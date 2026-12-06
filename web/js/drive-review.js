// A first-party preview route that never goes through the video Worker.
export function driveReviewUrl(source, proxyOrigin) {
  if (!source) return '';
  let url;
  try { url = new URL(source); } catch { return ''; }
  if (url.protocol !== 'https:' || url.username || url.password) return '';
  let id = '', resourceKey = '';
  if (url.origin === 'https://drive.google.com') {
    id = /^\/file\/d\/([A-Za-z0-9_-]+)(?:\/(?:view|preview))?\/?$/.exec(url.pathname)?.[1]
      || (['/open', '/uc'].includes(url.pathname) ? url.searchParams.get('id') : '');
    resourceKey = url.searchParams.get('resourcekey') || '';
  } else if (url.origin === proxyOrigin) {
    id = /^\/([A-Za-z0-9_-]+)\/?$/.exec(url.pathname)?.[1];
    if (id?.startsWith('cybr_')) return ''; // Native R2 file, not a Drive ID.
  }
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id || '')) return '';
  const direct = new URL('https://drive.google.com/file/d/' + id + '/view');
  if (/^[A-Za-z0-9_-]+$/.test(resourceKey)) direct.searchParams.set('resourcekey', resourceKey);
  return direct.href;
}

// The external player does not expose its clock to CYBR VIEW.
export function parseReviewTime(value) {
  const match = /^(?:(\d{1,3}):)?(\d{1,3}):([0-5]\d)(?:[.,](\d{1,3}))?$/.exec(String(value || '').trim());
  if (!match) return null;
  const [, hours, minutes, seconds, fraction] = match;
  if (hours && Number(minutes) >= 60) return null;
  return Number(hours || 0) * 3600 + Number(minutes) * 60 + Number(seconds) + Number('0.' + (fraction || '0'));
}


// The documented Drive media endpoint returns byte ranges for a shared MP4.
// Reuse the existing referrer-restricted browser key; no OAuth or server secret.
export function driveMediaUrl(source, proxyOrigin, browserKey) {
  if (!browserKey) return '';
  const view = driveReviewUrl(source, proxyOrigin);
  if (!view) return '';
  const parsed = new URL(view);
  // Resource-key links require a custom header that a native <video> cannot set.
  if (parsed.searchParams.has('resourcekey')) return '';
  const id = parsed.pathname.split('/')[3];
  const media = new URL('https://www.googleapis.com/drive/v3/files/' + id);
  media.searchParams.set('alt', 'media');
  media.searchParams.set('key', browserKey);
  return media.href;
}
