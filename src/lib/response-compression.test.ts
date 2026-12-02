import { describe, expect, it } from "vitest";

import { compressTextResponse } from "./response-compression";

// 4096 bytes of repeated "x" compresses well and clears MIN_COMPRESSIBLE_BYTES; both helpers exist so
// each test states only the variable it is about.
function textResponse(contentType = "text/html; charset=utf-8", size = 4096) {
  return new Response("x".repeat(size), { headers: { "content-type": contentType } });
}

function request(acceptEncoding: string) {
  return new Request("https://vibetrip.example.test/", {
    headers: { "accept-encoding": acceptEncoding },
  });
}

describe("response compression", () => {
  it("compresses a large HTML response with brotli", async () => {
    const response = await compressTextResponse(request("gzip, br"), textResponse());

    expect(response.headers.get("content-encoding")).toBe("br");
    expect(response.headers.get("vary")).toBe("Accept-Encoding");

    const body = new Uint8Array(await response.arrayBuffer());
    expect(body.byteLength).toBeLessThan(4096);
  });

  it("leaves identity-only clients uncompressed", async () => {
    const response = await compressTextResponse(request("identity"), textResponse());

    expect(response.headers.get("content-encoding")).toBeNull();
    expect(await response.text()).toHaveLength(4096);
  });

  it("does not compress tiny or non-text responses", async () => {
    const tiny = await compressTextResponse(request("gzip, br"), textResponse(undefined, 512));
    const image = await compressTextResponse(request("gzip, br"), textResponse("image/jpeg", 4096));

    expect(tiny.headers.get("content-encoding")).toBeNull();
    expect(image.headers.get("content-encoding")).toBeNull();

    // Reads the body to completion so undici does not report an unconsumed stream; the identity-only
    // case asserts the untouched length, proving no encoder ran.
    await tiny.body?.cancel();
    await image.body?.cancel();
  });

  it("does not encode an already encoded body", async () => {
    const original = new Response("x".repeat(4096), {
      headers: {
        "content-encoding": "gzip",
        "content-type": "text/html; charset=utf-8",
      },
    });
    const response = await compressTextResponse(request("gzip, br"), original);

    // Identity assertion: a pass-through must return the same object, not a rebuilt Response.
    expect(response).toBe(original);
    await original.body?.cancel();
  });
});
