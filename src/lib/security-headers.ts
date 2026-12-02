// TanStack Start emits inline hydration scripts and Tailwind emits inline style attributes, so
// 'unsafe-inline' is unavoidable unless the server gains a per-response nonce pipeline.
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

/** Headers safe to apply in every environment; HSTS is handled separately by protocol. */
export const securityResponseHeaders = {
  "Content-Security-Policy": contentSecurityPolicy,
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
};

/** Mutates a response so static route rules and dynamic SSR responses stay aligned. */
export function applySecurityHeaders(headers: Headers, secure: boolean) {
  for (const [name, value] of Object.entries(securityResponseHeaders)) {
    headers.set(name, value);
  }
  // Browsers ignore HSTS over HTTP; set it only when the request URL is genuinely secure.
  if (secure) {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
}
