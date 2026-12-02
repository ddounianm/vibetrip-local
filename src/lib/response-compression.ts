const MIN_COMPRESSIBLE_BYTES = 1024;
const NO_BODY_STATUSES = new Set([101, 204, 205, 304]);
const COMPRESSIBLE_CONTENT_TYPES = [
  "text/",
  "application/json",
  "application/javascript",
  "application/x-javascript",
  "text/javascript",
];

function acceptsCompression(encoding: string): "br" | "gzip" | null {
  if (/\bbr\b/i.test(encoding)) return "br";
  if (/\bgzip\b/i.test(encoding)) return "gzip";
  return null;
}

function isCompressibleContentType(contentType: string) {
  const type = contentType.toLowerCase();
  return COMPRESSIBLE_CONTENT_TYPES.some((candidate) => type.includes(candidate));
}

async function encode(buffer: Uint8Array, encoding: "br" | "gzip") {
  const zlib = await import("node:zlib");
  return new Promise<Uint8Array>((resolve, reject) => {
    const callback = (error: Error | null, result: Buffer) => {
      if (error) reject(error);
      else resolve(new Uint8Array(result));
    };

    if (encoding === "br") zlib.brotliCompress(buffer, callback);
    else zlib.gzip(buffer, callback);
  });
}

export async function compressTextResponse(request: Request, response: Response) {
  const acceptEncoding = request.headers.get("accept-encoding") ?? "";
  if (response.headers.has("content-encoding") || NO_BODY_STATUSES.has(response.status)) {
    return response;
  }

  if (
    !acceptsCompression(acceptEncoding) ||
    !isCompressibleContentType(response.headers.get("content-type") ?? "")
  ) {
    return response;
  }

  const body = new Uint8Array(await response.arrayBuffer());
  if (body.byteLength < MIN_COMPRESSIBLE_BYTES) {
    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  const encoding = acceptsCompression(acceptEncoding)!;
  const encoded = await encode(body, encoding);
  const headers = new Headers(response.headers);
  headers.set("content-encoding", encoding);
  headers.append("vary", "Accept-Encoding");
  headers.delete("content-length");

  return new Response(encoded, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
