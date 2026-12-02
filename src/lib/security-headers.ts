export const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
  "font-src 'self' https://fonts.gstatic.com",
  "frame-ancestors 'self'",
  "frame-src 'none'",
  "img-src 'self' data: blob: https://files.cdn-files-a.com https://cdn-cms.f-static.net https://cdn-cms.f-static.com https://static.s123-cdn-static-d.com",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
].join("; ");

export const securityResponseHeaders = {
  "Content-Security-Policy": contentSecurityPolicy,
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
};

export function applySecurityHeaders(headers: Headers, secure: boolean) {
  for (const [name, value] of Object.entries(securityResponseHeaders)) {
    headers.set(name, value);
  }
  if (secure) {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
}
