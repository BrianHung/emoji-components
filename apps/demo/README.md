# Demo site

The documentation site for `emoji-components`, served at [emoji.brianhung.me](https://emoji.brianhung.me). It is a Next.js App Router site, exported as static pages, plus a Cloudflare Worker that serves `/api/*` for the [semantic search example](https://emoji.brianhung.me/examples/semantic-search/). Both deploy as one Worker.

## Run locally

From the repository root:

```sh
export GITHUB_PACKAGES_TOKEN=$(gh auth token)   # or a token with read:packages, see below
npm install
npm run dev -w demo   # http://localhost:5199
```

The site's chrome (header, sidebar, table of contents, code blocks, copy-page menu) comes from `@brianhung/docs-ui`, a private package on GitHub Packages that the author's other docs sites share. Installing it needs `GITHUB_PACKAGES_TOKEN`, a GitHub token with `read:packages` that can see the package; `.npmrc` at the repository root reads it from the environment. Without it `npm install` fails for the whole repository, the packages included, because npm installs every workspace. CI passes the token from a repository secret, so pull requests from forks, which get no secrets, cannot build the site.

`npm run dev` writes the routes and the Markdown files (below) and starts `next dev`. `npm run build` writes the site to `out/`, and `npm start` serves it on port 5198 as Cloudflare does (trailing slashes, `.md` and `.txt` types). To run the Worker with the built site, `npm run build && npm run dev:worker`.

Workers AI and Vectorize have no local mode, so `.env.development` points the dev pages at the deployed API (`NEXT_PUBLIC_SEARCH_API_URL`). To run the local Worker against the real bindings instead, unset it, sign in with Wrangler, and set `CLOUDFLARE_REMOTE_BINDINGS=1`.

## Project layout

| Path | Contents |
|---|---|
| `content/` | The docs as MDX: `index.mdx` is the home page, `examples/<id>/index.mdx` an example, beside its live demo. `meta.json` orders them. |
| `src/app/` | The App Router: `(site)/` holds the home page, the gallery, and the examples index. `scripts/routes.ts` writes one route per example (gitignored), so each page's JavaScript holds only its own demo. |
| `src/styles/<app>/` | An app style: a `picker.tsx` layout and a `scene.tsx` mockup. |
| `src/components/` | shadcn/ui components (`ui/`), the site's parts on `@brianhung/docs-ui` (`site/`), the home page and gallery, and the Tiptap, Lexical, and typeahead integrations. |
| `registry/` | The shadcn registry items. `aria/` holds the React Aria popover, which `tsc` skips because it needs that base. `npm run build:registry` writes the items to `public/r/` for the site and to `packages/react/r/`, which `emoji-components` ships for installs from jsDelivr. |
| `scripts/` | `routes.ts` (the example routes, and with `--e2e` or `E2E_BUILD=1` the test pages at `/e2e/pages/<name>/`), `assets.ts` (`/docs.md`, `/examples/*.md`, `/llms.txt`, the sitemap, and the API reference, from the MDX), `serve.ts` (serves `out/`). |
| `loaders/` | webpack loaders for what the code expects from its Vite days: `?raw`, `import.meta.glob`, and `{#id}` headings. |
| `worker/` | The Worker for `/api/*`. |
| `scripts/og/` | OG image and video generator (`npm run og`), rendered from the test page `/e2e/pages/og/`. |

## Deploy

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/BrianHung/emoji-components/tree/main/apps/demo)

Or, from `apps/demo` with Wrangler:

```sh
npm run create-index           # Vectorize index emoji-bge-large, 1,024 dimensions, cosine
npm run build && npm run deploy
npx wrangler secret put ADMIN_TOKEN
npm run seed -- --url https://emoji-picker.<subdomain>.workers.dev --token "$ADMIN_TOKEN"
```

`npm run seed` embeds every emoji into the index. It is safe to run again. Add `--custom ./my-emoji.json` to index your own emoji too.

The Worker is configured in both `cloudflare.config.ts` (for the `cf` CLI) and `wrangler.jsonc` (for the Deploy button and Workers Builds). Keep them in sync. `npm test` fails if they differ. To call the API from another origin, add it to `ALLOWED_ORIGINS` and build the pages with `NEXT_PUBLIC_SEARCH_API_URL` set to the Worker's URL.

## API

| Route | Body | Response |
|---|---|---|
| `POST /api/embed-search` | `{ query, limit?, custom? }` | `{ hits, model, timings }` |
| `POST /api/decide` | `{ query, limit?, custom? }` | `{ hits, model, usage, timings }` |
| `POST /api/admin/seed` | `{ from?, count?, custom? }` with `Authorization: Bearer <ADMIN_TOKEN>` | `{ total, from, next, done, upserted, mutationIds }` |
| `GET /api/health` | | Corpus size, index size, and model ids |

`limit` is 1–50 and defaults to 24. `custom: true` includes custom emoji. An unreachable binding or an empty index returns `503`.

`/api/embed-search` embeds the query with `@cf/baai/bge-large-en-v1.5` and queries Vectorize. `/api/decide` asks Jev (`typesafe/jev`) in two rounds because a question takes at most 255 options: first the emoji names in groups of 250, then one question over each group's top picks. Per-search measurements on this site, with the Clef models swapped in for comparison (the API always uses Jev):

| Model | Latency | Cost |
|---|---|---|
| `typesafe/jev` | 0.8 s | $0.0007 |
| `@cf/cloudflare/clef-omni` | 2.0 s | $0.0047 |
| `@cf/cloudflare/clef` | 4.3 s | $0.0075 |
| `@cf/cloudflare/clef-flash` | 5.9 s | $0.0012 |

## Custom emoji

The search corpus includes `src/lib/semantic-search/custom-emoji.json`, in the library's `CustomEmoji` shape with an optional `description`. To build the on-device index for your own set:

```sh
npx tsx scripts/embed-emoji.ts --custom ./my-emoji.json --out public/embeddings/custom.i8
```

## Test

```sh
npm test            # Worker tests, with Workers AI and Vectorize mocked
npm run typecheck
npx tsx worker/test/mock-server.ts --port 8799   # the Worker over mocked bindings
npm run test:e2e    # Playwright, one spec per concern: keyboard, editors, layout, IME, perf, visual
npm run test:keyboard   # the keyboard contract on one surface per kind of picker, desktop and phone
```

`e2e/keyboard.spec.ts` records each representative surface's key trace in `e2e/__snapshots__/keyboard.spec.ts/<project>/` (regenerate with `npm run test:keyboard:update`). Visual baselines are local (light and dark on desktop, light on a phone). Capture them with `npm run test:baseline`.

### Accessibility

```sh
npm run test:a11y            # axe-core (WCAG 2.2 A/AA + best practice) on every page and picker surface, light and dark, desktop
npm run test:sr:voiceover    # VoiceOver on macOS (Guidepup)
npm run test:sr:nvda         # NVDA on Windows (Guidepup)
```

`e2e/a11y/` opens every surface in `e2e/surfaces.ts` and requires zero axe violations, except the ones listed in `e2e/a11y/known.ts` (rule id and element pattern, each a bug to fix). `e2e/sr/scenarios.ts` holds eight keyboard scenarios that assert what the screen reader says (search field and result count, emoji names with skin tone, section names, the pick, Escape, the reaction row, and collapsible section headers). CI runs them in `.github/workflows/screen-readers.yml`.

The screen reader suites skip locally until the machine is set up for automation. Setup changes OS settings. On macOS, it enables "Allow VoiceOver to be controlled with AppleScript"; if SIP blocks that, follow [Guidepup's manual VoiceOver setup](https://www.guidepup.dev/docs/guides/manual-voiceover-setup). Run these commands once per machine, and again for each new Guidepup version:

```sh
npx @guidepup/setup setup
npx @guidepup/setup install   # from apps/demo
```

JAWS is not automated: it needs a license, and Guidepup has no JAWS driver. Before a release, run the same scenarios by hand in JAWS with Chrome.
