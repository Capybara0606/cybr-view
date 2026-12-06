import test from 'node:test';
import assert from 'node:assert/strict';
import { driveMediaUrl, driveReviewUrl, parseReviewTime } from '../web/js/drive-review.js';

const proxy = 'https://review-proxy.example';
const drive = 'https://drive.google.com';
const file = 'drive-id_123456';
const direct = drive + '/file/d/' + file + '/view';

test('Drive route uses the original file and never routes through the worker', () => {
  assert.equal(driveReviewUrl(direct + '?usp=sharing', proxy), direct);
  assert.equal(driveReviewUrl(drive + '/open?id=' + file, proxy), direct);
  assert.equal(driveReviewUrl(drive + '/uc?id=' + file, proxy), direct);
  assert.equal(driveReviewUrl(proxy + '/' + file + '?download=video.mp4', proxy), direct);
  assert.equal(driveReviewUrl(direct + '?resourcekey=0-allow_key', proxy), direct + '?resourcekey=0-allow_key');
});
test('Drive route rejects non-Drive sources, impostors and R2 files', () => {
  for (const url of ['', 'javascript:foo', 'https://example.com/' + file,
    'https://drive.google.com.example.com/file/d/' + file + '/view',
    'http://drive.google.com/file/d/' + file + '/view', drive + '/drive/folders/' + file,
    'https://user@drive.google.com/file/d/' + file + '/view',
    proxy + '/cybr_123456789abcdef', proxy + '/upload/' + file]) {
    assert.equal(driveReviewUrl(url, proxy), '', url);
  }
});
test('manual review time accepts the displayed Drive clock without inventing a time', () => {
  assert.equal(parseReviewTime(' 02:35 '), 155);
  assert.equal(parseReviewTime('1:03:05.50'), 3785.5);
  assert.equal(parseReviewTime('16:58'), 1018);
  assert.equal(parseReviewTime('00:00'), 0);
  for (const raw of ['', '2', '2:88', '1:60:03', '-02:00', '2:05 nonsense']) assert.equal(parseReviewTime(raw), null);
});


test('native media uses existing browser key and does not rewrite unrelated video URLs', () => {
  const native = new URL(driveMediaUrl(direct, proxy, 'test-key'));
  assert.equal(native.origin, 'https://www.googleapis.com');
  assert.equal(native.pathname, '/drive/v3/files/' + file);
  assert.equal(native.searchParams.get('key'), 'test-key');
  assert.equal(native.searchParams.get('alt'), 'media');
  assert.equal(driveMediaUrl(direct, proxy, ''), '');
  assert.equal(driveMediaUrl(direct + '?resourcekey=0-allow_key', proxy, 'test-key'), '');
  assert.equal(driveMediaUrl(proxy + '/cybr_123456789abcdef', proxy, 'test-key'), '');
});
