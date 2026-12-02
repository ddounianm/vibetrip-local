import { describe, expect, it } from "vitest";

import {
  applySecurityHeaders,
  contentSecurityPolicy,
  securityResponseHeaders,
} from "./security-headers";

describe("security headers", () => {
  it("applies the standard headers to every response", () => {
    const headers = new Headers();
    applySecurityHeaders(headers, false);

    expect(headers.get("Content-Security-Policy")).toBe(contentSecurityPolicy);
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("X-Frame-Options")).toBe("SAMEORIGIN");
    expect(headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    // HSTS must be absent over plain HTTP: browsers ignore it there, and emitting it would make the
    // dynamic SSR path disagree with nitro's static routeRules.
    expect(headers.get("Strict-Transport-Security")).toBeNull();
  });

  it("enables HSTS for HTTPS requests", () => {
    const headers = new Headers();
    applySecurityHeaders(headers, true);

    expect(headers.get("Strict-Transport-Security")).toBe("max-age=31536000; includeSubDomains");
  });

  it("allows the image and font hosts used by the site", () => {
    // Regression guard: destination photos are hot-linked from these CDNs, so dropping an entry from
    // img-src silently breaks src/data/vibetrip.ts imagery.
    expect(contentSecurityPolicy).toContain("https://files.cdn-files-a.com");
    expect(contentSecurityPolicy).toContain("https://cdn-cms.f-static.net");
    expect(contentSecurityPolicy).toContain("https://cdn-cms.f-static.com");
    expect(contentSecurityPolicy).toContain("https://static.s123-cdn-static-d.com");
    expect(contentSecurityPolicy).toContain("https://fonts.gstatic.com");
    // Exact count: vite.config.ts spreads this object into nitro routeRules, so a new header must be
    // reviewed for both environments rather than added silently.
    expect(Object.keys(securityResponseHeaders)).toHaveLength(4);
  });
});
