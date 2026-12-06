import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const playerSource = readFileSync(new URL('../web/js/player.js', import.meta.url), 'utf8')
  .replace(/^import .*;\n/gm, '')
  .replace('export function createPlayer', 'function createPlayer')
  + '\ncreatePlayer;';

function playerHarness({ ios = false, fetch = async () => { throw Error('Unexpected fetch'); } } = {}) {
  function element() {
    const children = new Map();
    const events = new Map();
    return {
      hidden: false, textContent: '', dataset: {}, style: {},
      classList: { toggle() {}, add() {}, remove() {} },
      addEventListener(name, cb) { const list = events.get(name) || []; list.push(cb); events.set(name, list); },
      fire(name) { for (const cb of events.get(name) || []) cb({}); },
      querySelector(name) { if (!children.has(name)) children.set(name, element()); return children.get(name); },
      querySelectorAll() { return []; },
      setAttribute() {}, removeAttribute(name) { delete this[name]; }, appendChild(node) { this.child = node; },
    };
  }
  const nodes = new Map();
  const get = (id) => { if (!nodes.has(id)) nodes.set(id, element()); return nodes.get(id); };
  const video = Object.assign(get('video'), {
    buffered: [], paused: true, readyState: 0, currentTime: 0, duration: NaN,
    loads: [], plays: [], volume: 1, playbackRate: 1,
    load() { this.readyState = 0; this.paused = true; this.loads.push(this.src); },
    play() { this.paused = false; this.plays.push(this.src); return Promise.resolve(); },
    pause() { this.paused = true; this.fire('pause'); },
  });
  const timers = new Map();
  let now = 0; let id = 0;
  function advance(ms) {
    const end = now + ms;
    for (;;) {
      const next = [...timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
      if (!next) break;
      timers.delete(next[0]); now = next[1].at; next[1].cb();
    }
    now = end;
  }
  const revoked = [];
  const createPlayer = runInNewContext(playerSource, {
    CONFIG: { video: { fps: 25 } }, formatTime: String, formatTimecode: String, formatCode: String,
    navigator: { userAgent: ios ? 'iPhone' : 'Chrome', platform: '', maxTouchPoints: 0 },
    document: { getElementById: get, querySelector: get, createElement: element, addEventListener() {} },
    URL: { createObjectURL: () => 'blob:local', revokeObjectURL: (url) => revoked.push(url) },
    AbortController, fetch, setTimeout(cb, ms) { timers.set(++id, { cb, at: now + ms }); return id; },
    clearTimeout(key) { timers.delete(key); },
  });
  const player = createPlayer({ enhanced: true });
  return { player, video, advance, get, revoked };
}

const url = 'https://review.example/video.mp4';
const flush = () => new Promise((resolve) => setImmediate(resolve));
const probe = (size = 8) => new Response(null, { status: 206, headers: { 'Content-Range': 'bytes 0-0/' + size } });
const clip = () => new Response(new Uint8Array(8), { headers: { 'Content-Type': 'video/mp4', 'Content-Length': '8' } });

test('healthy native playback never reloads or downloads', () => {
  const { player, video, advance, get } = playerHarness();
  player.setSource(url);
  video.readyState = 2;
  video.fire('loadeddata');
  advance(60_000);
  assert.deepEqual(video.loads, [url]);
  assert.equal(get('fallback').hidden, true);
});

test('metadata alone does not hide a stalled first frame; native retry preserves play intent', () => {
  const { player, video, advance } = playerHarness();
  player.setSource(url); player.play();
  video.readyState = 1; video.fire('loadedmetadata');
  advance(6500);
  assert.deepEqual(video.loads, [url, url]);
  assert.deepEqual(video.plays, [url, url]);
  video.readyState = 2; video.fire('canplay');
  advance(60_000);
  assert.equal(video.loads.length, 2);
});

test('persistent startup stall recovers in the player with an explicitly requested bounded MP4', async () => {
  let calls = 0;
  const { player, video, advance, get } = playerHarness({ fetch: async () => ++calls === 1 ? probe() : clip() });
  player.setSource(url); player.play();
  advance(13_000); await flush();
  assert.equal(calls, 2);
  assert.deepEqual(video.loads, [url, url, 'blob:local']);
  assert.equal(video.plays.at(-1), 'blob:local');
  video.readyState = 2; video.fire('canplay');
  advance(60_000);
  assert.equal(get('fallback').hidden, true);
});

test('an unsolicited full download is never started; reviewer sees a useful retry', () => {
  let calls = 0;
  const { player, video, advance, get } = playerHarness({ fetch: async () => { calls++; } });
  player.setSource(url);
  advance(60_000);
  assert.equal(calls, 0);
  assert.equal(get('fallback').hidden, false);
  assert.match(get('fallback').querySelector('.fallback-text').textContent, /Reintentar.*Descargar/);
  get('fallback').child.fire('click');
  assert.equal(get('fallback').hidden, true);
  assert.equal(video.plays.at(-1), url);
});

test('timeout aborts a full-fetch attempt and a missing response never spins forever', async () => {
  let signal; let calls = 0;
  const { player, advance, get } = playerHarness({ fetch: async (_, opts) => {
    if (++calls === 1) return probe();
    signal = opts.signal;
    return new Promise(() => {});
  } });
  player.setSource(url); player.play();
  advance(13_000); await flush();
  advance(18_000);
  assert.equal(signal.aborted, true);
  assert.equal(get('fallback').hidden, false);
});

test('switching version cancels old recovery and never applies a stale MP4', async () => {
  let finish, signal; let calls = 0;
  const { player, video, advance } = playerHarness({ fetch: async (_, opts) => {
    if (++calls === 1) return probe();
    signal = opts.signal;
    return new Promise((done) => { finish = done; });
  } });
  player.setSource(url); player.play();
  advance(13_000); await flush();
  const next = url + '?different';
  player.setSource(next);
  assert.equal(signal.aborted, true);
  finish(clip()); await flush();
  assert.equal(video.loads.at(-1), next);
  assert.ok(!video.loads.includes('blob:local'));
});

test('iOS does not reload the source or fetch the whole file outside a user gesture', () => {
  const { player, video, advance, get } = playerHarness({ ios: true });
  player.setSource(url);
  advance(60_000);
  assert.equal(get('fallback').hidden, true);
  player.play();
  advance(6500);
  assert.deepEqual(video.loads, [url]);
  assert.equal(get('fallback').hidden, false);
});

test('oversized or non-range response never starts a full download', async () => {
  let calls = 0;
  const { player, advance, get } = playerHarness({ fetch: async () => { calls++; return probe(200_000_000); } });
  player.setSource(url); player.play();
  advance(13_000); await flush();
  assert.equal(calls, 1);
  assert.equal(get('fallback').hidden, false);
});


test('pausing cancels a pending full fetch and does not restart playback', async () => {
  let signal; let calls = 0;
  const { player, video, advance } = playerHarness({ fetch: async (_, opts) => {
    if (++calls === 1) return probe();
    signal = opts.signal;
    return new Promise(() => {});
  } });
  player.setSource(url); player.play();
  advance(13_000); await flush();
  player.pause();
  assert.equal(signal.aborted, true);
  assert.equal(video.paused, true);
  assert.ok(!video.loads.includes('blob:local'));
});

test('an initial network error starts the bounded retry without waiting for two full timers', () => {
  const { player, video, advance } = playerHarness();
  player.setSource(url);
  video.fire('error');
  advance(250);
  assert.deepEqual(video.loads, [url, url]);
});

test('a failed native Drive source changes host while keeping the review player', () => {
  const { player, video, advance, get } = playerHarness();
  const backup = 'https://proxy.example/video.mp4';
  player.setSource(url, false, backup);
  player.play();
  advance(6500);
  assert.deepEqual(video.loads, [url, backup]);
  assert.deepEqual(video.plays, [url, backup]);
  video.readyState = 2;
  video.fire('canplay');
  advance(60_000);
  assert.equal(get('fallback').hidden, true);
});

test('iOS only switches to the backup after the user starts playback', () => {
  const { player, video, advance } = playerHarness({ ios: true });
  const backup = 'https://proxy.example/video.mp4';
  player.setSource(url, false, backup);
  advance(60_000);
  assert.deepEqual(video.loads, [url]);
  player.play();
  advance(6500);
  assert.deepEqual(video.loads, [url, backup]);
});
