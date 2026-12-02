# VibeTrip

VibeTrip is a standalone React and TanStack Start web app for discovering Mediterranean destinations, starting conversations, and planning outings with friends.

## Features

- **Blue Escape:** browse destinations, filter by city or activity, search, and save favorites.
- **TalkBox:** explore questions by category, draw a random question, and save favorites.
- **Let's Go:** choose an outing, adjust participants, compare a budget, and prepare an email summary.
- Favorites are stored locally in the browser.

## Tech stack

- React 19
- TanStack Start and TanStack Router
- TypeScript
- Vite 8
- Tailwind CSS 4
- Radix UI and shadcn/ui components
- Nitro
- Vitest and Testing Library

## Repository

```text
https://github.com/ddounianm/vibetrip-local.git
```

## Requirements

Install the following before running the project:

- Git 2.52.0 or newer
- Node.js 22.12.0 or newer
- Bun 1.4.5 or newer

See [requirements.txt](requirements.txt) for the system requirement checklist. JavaScript package dependencies are defined in [package.json](package.json). Bun uses [bun.lock](bun.lock) as the canonical lockfile, while [package-lock.json](package-lock.json) is also committed for npm-based audit and CI tooling; this is not a Python project and does not use `pip`.

## Clone and install

```sh
git clone https://github.com/ddounianm/vibetrip-local.git
cd vibetrip-local
bun install
```

## Environment setup

No secrets or environment variables are required to run VibeTrip locally.

Create a local environment file from the provided template:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env
```

**macOS or Linux**

```sh
cp .env.example .env
```

The `.env` file is ignored by Git. Use it only for local overrides and never commit credentials or other secrets. The tracked [.env.example](.env.example) contains no secret values.

### Audit finding: `@azure/keyvault-secrets`

The reported `bun.lock:988` match is the optional peer-dependency name `@azure/keyvault-secrets` and its version range `^4.10.0`. It is metadata for the `unstorage` package, not an Azure Vault URL, credential, token, or password. VibeTrip does not use Azure Key Vault, and no environment variable or credential rotation is required for this finding.

`bun run test` proves this on every run: [src/lib/security-headers.test.ts](src/lib/security-headers.test.ts) asserts the string only ever appears inside a `peerDependencies` declaration, that it is never installed as a real, dev, or optional dependency in `package-lock.json`, and that every value attached to it is a version range or the `optional` flag rather than something that could hold a key.

If a real secret is introduced later, give it a documented name in `.env.example`, read it through the environment at runtime, keep the populated `.env` file ignored, and rotate it immediately if it reaches Git.

## Run locally

```sh
bun run dev
```

Open http://127.0.0.1:8081.

## Available scripts

| Command                | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| `bun run dev`          | Start the Vite development server on port 8081.                          |
| `bun run build`        | Create the production client, SSR, and Nitro server build.               |
| `bun run build:static` | Prerender every route into `dist/client` for file-only hosting.          |
| `bun run preview`      | Start the built Nitro Node.js server after running the production build. |
| `bun run test`         | Run the Vitest suite once.                                               |
| `bun run test:watch`   | Run Vitest in watch mode.                                                |
| `bun run lint`         | Run ESLint.                                                              |
| `bun run format`       | Format the project with Prettier.                                        |

## Verify the project

```sh
bun run test
bun run lint
bun run build
```

The production build uses Nitro's Node.js server preset and writes its output to `.output`.

## Production preview

Build the app first, then start the generated Node.js server:

```sh
bun run build
bun run preview
```

By default, open http://127.0.0.1:3000. To use another port on Windows PowerShell:

```powershell
$env:PORT = "8082"
bun run preview
```

On macOS or Linux:

```sh
PORT=8082 bun run preview
```

## Deploy

Two build outputs are supported, and each applies security headers and compression in a different place:

| Target                  | Build                  | Served directory | Headers and compression applied by                                            |
| ----------------------- | ---------------------- | ---------------- | ----------------------------------------------------------------------------- |
| Node.js server          | `bun run build`        | `.output`        | `src/server.ts` at runtime plus Nitro route rules for static files            |
| Wasmer Edge static site | `bun run build:static` | `dist/client`    | Static Web Server, configured by [settings/config.toml](settings/config.toml) |

For Wasmer Edge, set `owner` and `name` in [app.yaml](app.yaml) and `[package].name` in [wasmer.toml](wasmer.toml) to your account, then:

```sh
wasmer login
bun run build:static
wasmer deploy
```

`dist/` is ignored by Git, so the static build must run immediately before `wasmer deploy`: the manifest maps `/public` to `dist/client`, and the package upload fails when that directory is missing. The deployment URL is `https://<name>.wasmer.app`, or `https://<name>-<owner>.wasmer.app` if that name is taken.

## Security and performance

The production build applies CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy` headers to HTML, JavaScript, CSS, and image responses. Nitro also generates gzip and Brotli variants of eligible static assets. The server entry adds the same security headers and Brotli or gzip compression for dynamic text responses that do not already have an encoding. Hosted deployments must rebuild and publish the current `.output` bundle; a pushed repository change alone does not update an already running Wasmer preview.

Because the static deployment path never runs that server code, [settings/config.toml](settings/config.toml) repeats the same five headers and turns on `compression` and `compression-static`. `bun run test` compares the two copies and fails if they drift, so the edge configuration cannot silently fall behind `src/lib/security-headers.ts`.

Audit findings about missing headers or compression on the live URL describe the deployed release, not the repository: they clear only after a redeploy of the current build. Verify with a `GET` — a `HEAD` request has no body, so the size gate leaves it uncompressed and `content-encoding` looks absent:

```sh
curl -s -o /dev/null -D - -H "Accept-Encoding: br, gzip" https://<your-app>.wasmer.app/ \
  | grep -iE "strict-transport|content-security|x-content-type|x-frame|referrer|content-encoding"
```

The homepage hero is served as a 1440-pixel WebP image when the browser supports it. The JPEG fallback is separately resized and compressed to approximately 174 KiB, keeping every local hero variant below the 300 KiB audit threshold.

## Project structure

```text
app.yaml                Wasmer Edge app manifest for the static deployment
settings/config.toml    Static Web Server headers and compression for the static deployment
wasmer.toml             Wasmer package manifest that bundles dist/client with the static server
public/                 Static public assets
src/
  assets/               Local image assets, including WebP and JPEG hero variants
  components/
    site/               Route-specific sections for home, discovery, TalkBox, and Let's Go
    ui/                 Reusable shadcn/ui primitives
  data/vibetrip.ts      Destinations, questions, outings, and prices
  hooks/                Browser hooks, including favorites
  lib/                  Planning, security, compression, clipboard, and email utilities
  routes/               File-based routes that compose page-level sections
  test/                 Test setup and routing tests
  router.tsx            Router configuration
  server.ts             Server entry, SSR error handling, headers, and compression
  start.ts              Server middleware configuration
  styles.css            Global styles
```

## Notes

- Some destination and section images are loaded from external CDN URLs, so internet access is required to display them.
- Outing prices are indicative estimates. VibeTrip does not process payments.
- `src/routeTree.gen.ts` is generated by TanStack Router and should not be edited manually.
- Generated dependencies and build output are intentionally excluded from Git.

## License

VibeTrip is released under the [MIT License](LICENSE).
