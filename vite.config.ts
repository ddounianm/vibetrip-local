import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { securityResponseHeaders } from "./src/lib/security-headers.ts";

// A static host (Wasmer Static Web Server) serves the prerendered HTML itself and applies headers and
// compression at the edge, so BUILD_TARGET=static drops nitro: prerender needs Start's own
// dist/server/server.js, and nitro replaces that output with .output.
const staticBuild = process.env["BUILD_TARGET"] === "static";

// Plugin order is load-bearing: tsconfigPaths must resolve "@" aliases before tanstackStart splits
// client/server graphs, and nitro is registered after Start so it wraps the already-built SSR output.
export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      server: { entry: "server" },
      prerender: staticBuild
        ? {
            enabled: true,
            crawlLinks: true,
            failOnError: true,
          }
        : { enabled: false },
      // Build-time guard: a client-reachable import of server/** or "server-only" fails the build
      // instead of silently bundling server credentials into browser code.
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
    // Nitro produces the deployable node-server only for `build`; `dev` is served by Vite, so adding
    // it there would precompress assets and hide the src/server.ts header/compression path.
    ...(command === "build" && !staticBuild
      ? [
          nitro({
            preset: "node-server",
            compressPublicAssets: { gzip: true, brotli: true },
            routeRules: {
              // Same header set src/server.ts applies at runtime, plus HSTS: nitro serves static
              // assets without the fetch handler, so it needs its own copy of the policy.
              "/**": {
                headers: {
                  ...securityResponseHeaders,
                  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
                },
              },
            },
          }),
        ]
      : []),
    viteReact(),
  ],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    // React and react-query must stay single-instance: nested copies break hooks and let a second
    // QueryClientProvider shadow the one created per request in src/router.tsx.
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  server: {
    // Loopback only and strictPort: the dev server has no auth, so it must not be reachable from the
    // LAN, and failing fast beats silently shifting to a port another process already owns.
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
  },
}));
