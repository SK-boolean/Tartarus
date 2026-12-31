// The retention endpoint lives on the same backend that receives uploads.
// VITE_UPLOAD_API_URL may be that backend's base URL or its full upload URL.
export function retentionUrl(uploadUrl) {
  if (!uploadUrl) return '/api/retention';
  const url = new URL(uploadUrl, 'http://same-origin.invalid');
  const prefix = url.pathname.replace(/\/api(\/.*)?$/, '').replace(/\/+$/, '');
  const path = `${prefix}/api/retention`;
  return /^https?:\/\//i.test(uploadUrl) ? `${url.origin}${path}` : path;
}
