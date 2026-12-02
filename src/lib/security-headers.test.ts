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
    expect(headers.get("Strict-Transport-Security")).toBeNull();
  });

  it("enables HSTS for HTTPS requests", () => {
    const headers = new Headers();
    applySecurityHeaders(headers, true);

    expect(headers.get("Strict-Transport-Security")).toBe("max-age=31536000; includeSubDomains");
  });

  it("allows the image and font hosts used by the site", () => {
    expect(contentSecurityPolicy).toContain("https://files.cdn-files-a.com");
    expect(contentSecurityPolicy).toContain("https://cdn-cms.f-static.net");
    expect(contentSecurityPolicy).toContain("https://cdn-cms.f-static.com");
    expect(contentSecurityPolicy).toContain("https://static.s123-cdn-static-d.com");
    expect(contentSecurityPolicy).toContain("https://fonts.gstatic.com");
    expect(Object.keys(securityResponseHeaders)).toHaveLength(4);
  });
});
