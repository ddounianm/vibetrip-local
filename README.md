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

## Run locally

```sh
bun run dev
```

Open http://127.0.0.1:8081.

## Available scripts

| Command              | Purpose                                                                  |
| -------------------- | ------------------------------------------------------------------------ |
| `bun run dev`        | Start the Vite development server on port 8081.                          |
| `bun run build`      | Create the production client, SSR, and Nitro server build.               |
| `bun run preview`    | Start the built Nitro Node.js server after running the production build. |
| `bun run test`       | Run the Vitest suite once.                                               |
| `bun run test:watch` | Run Vitest in watch mode.                                                |
| `bun run lint`       | Run ESLint.                                                              |
| `bun run format`     | Format the project with Prettier.                                        |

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

## Security and performance

The production build applies CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy` headers to HTML, JavaScript, CSS, and image responses. Nitro also generates gzip and Brotli variants of eligible static assets. The server entry adds the same security headers and Brotli or gzip compression for dynamic text responses that do not already have an encoding. Hosted deployments must rebuild and publish the current `.output` bundle; a pushed repository change alone does not update an already running Wasmer preview.

The homepage hero is served as a 1440-pixel WebP image when the browser supports it. The JPEG fallback is separately resized and compressed to approximately 174 KiB, keeping every local hero variant below the 300 KiB audit threshold.

## Project structure

```text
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
