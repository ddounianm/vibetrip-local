// Encoding very small bodies costs more header handling than it saves, so leave them as identity.
const MIN_COMPRESSIBLE_BYTES = 1024;
// Intermediate responses never carry a body worth encoding.
const NO_BODY_STATUSES = new Set([101, 204, 205, 304]);
const COMPRESSIBLE_CONTENT_TYPES = [
  "text/",
  "application/json",
  "application/javascript",
  "application/x-javascript",
  "text/javascript",
];

/** Selects the strongest encoding the client actually announced. */
function acceptsCompression(encoding: string): "br" | "gzip" | null {
  if (/\bbr\b/i.test(encoding)) return "br";
  if (/\bgzip\b/i.test(encoding)) return "gzip";
  return null;
}

/** Restricts encoding to text-like payloads that benefit from compression. */
function isCompressibleContentType(contentType: string) {
  const type = contentType.toLowerCase();
  return COMPRESSIBLE_CONTENT_TYPES.some((candidate) => type.includes(candidate));
}

/** Wraps Node's callback codecs because dynamic server routes use Web Response bodies. */
async function encode(buffer: Uint8Array, encoding: "br" | "gzip") {
  const zlib = await import("node:zlib");
  return new Promise<Uint8Array<ArrayBuffer>>((resolve, reject) => {
    const callback = (error: Error | null, result: Buffer) => {
      if (error) {
        reject(error);
        return;
      }
      // Copying into a length-sized view gives the Response body an explicitly ArrayBuffer-backed
      // typed array instead of Node's broader ArrayBufferLike Buffer type.
      const encodedBody = new Uint8Array(result.byteLength);
      encodedBody.set(result);
      resolve(encodedBody);
    };

    if (encoding === "br") zlib.brotliCompress(buffer, callback);
    else zlib.gzip(buffer, callback);
  });
}

/**
 * Compresses an uncompressed text response for clients that announced an accepted codec.
 * Hosts that already encoded the response are left untouched to avoid double encoding.
 */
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
  // Below the threshold the response is rebuilt rather than returned as-is: reading arrayBuffer()
  // consumes the original body, so reusing that Response would yield an empty stream.
  if (body.byteLength < MIN_COMPRESSIBLE_BYTES) {
    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  }

  // Re-checked after the size gate; the earlier guard already rejected unsupported clients, so this
  // narrows the type without changing behaviour.
  const encoding = acceptsCompression(acceptEncoding)!;
  const encoded = await encode(body, encoding);
  const headers = new Headers(response.headers);
  headers.set("content-encoding", encoding);
  // Caches must key on Accept-Encoding, otherwise a brotli body could be served to a gzip-only client.
  headers.append("vary", "Accept-Encoding");
  // Length now describes the identity body and would truncate the encoded one.
  headers.delete("content-length");

  return new Response(encoded, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
