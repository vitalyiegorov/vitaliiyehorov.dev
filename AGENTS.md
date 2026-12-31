# vitaliiyehorov.dev

Personal landing page of Vitalii Yehorov. One Next.js 16 app at the repo root, deployed on Vercel. English only. The home address opens one of several finished 3D worlds at random.

## Stack

- Next.js 16.5 (App Router, Cache Components), React 19.3, TypeScript 7 strict.
- `src/proxy.ts` rewrites `/` to a random entry of `src/world/constant/worlds.constant.ts`, or to `/index.md` for agents that ask for Markdown. Every world also has its own address, such as `/flight`.
- The sources of the five 3D worlds are in `worlds/` (own `package.json`, not part of lint, format and type checks); `bash worlds/build.sh [world]` writes the finished page and files. Change a world there, never in its output, and commit both. `both` has no build: edit `public/both` and its page. `world-support.util.ts` puts the Ukraine badge, the donation section and the code link into every world.
- A world is a finished static page: `src/world/html/<world>.html` plus its files in `public/<world>/`. `serve-world.util.ts` replaces its title, description, social tags and icon with the shared head (`world-head.constant.ts`) and adds `<base href="/<world>/">`. The shared script keeps `#` links on the page, because `<base>` would send them elsewhere. It also presses the world's tilt button (`#tilt`, `#shake` or `#btn-tilt`) on the first tap, because Safari only shows the motion prompt after a tap, never on load or after a swipe. A world hides that button when tilt does not apply. At `/` it also starts every load from the top: the browser would otherwise restore the scroll position and `#` of the previous world. It sets `scrollRestoration` to `manual` on `pagehide`, because the browser follows the mode saved with the page that was left. Safari ignores `<base>` for `import()` in an inline script, so a world writes `import(new URL('./file.js', document.baseURI))`. Worlds are prerendered at build time.
- Every world shares one "All projects" sheet: `world-projects.util.ts` renders `src/site/constant/projects.constant.ts` into a shadow root before `</body>`, with one paper and ink colour per world. A link with `data-all-projects` in the world's own page opens it; its `href` points at the world's own list, for visitors without scripts. While it is open its script keeps touches, wheel and keys away from the world. The shared head script hides finger movement under 14 px on a link, because the worlds take 8 px for a swipe and would swallow the tap.
- To add a world, add its sources to `worlds/`, with `data-all-projects` links and the two `ukraine` comments, and its name to `worlds.constant.ts`, a `src/app/<world>/route.ts` and the list in `test/e2e/worlds.spec.ts`. Give its menu a `data-all-projects` link, visible in the project scenes, and the sheet its colours. Give its sound button the id `sound`: the shared script knows it and keeps its first tap away from the motion question.
- Before a world goes in, check it with the `showstopper` skill (`audit.mjs`) and record it in iPhone Safari. Its picture must reach behind both bars.
- Add `?speed` to the address of a world to see its pictures per second, late frames, canvas size and sound state on a real phone (`public/speed.js`). An iPhone in Low Power Mode shows at most 30 pictures per second.
- Third-party code and fonts inside the worlds are listed in `public/licenses.txt`. Only openly licensed files go into this public repo. Tanker (Fontshare) may not be redistributed, so `next.config.ts` rewrites `/both/fonts/Tanker.woff2` to Fontshare; never commit it.
- Bun 1.5.0 for install, scripts, format, lint and type check (`bun fmt`, `bun lint`, `bun check`); Next.js and Playwright run on Node 24, so `src/` uses no Bun APIs. Read the version-matched Next.js docs in `node_modules/next/dist/docs/` before relying on memory for a Next API.

## Conventions

- Files live at `src/<module>/<type>/<kebab-name>.<type>.ts(x)` (types: `util`, `constant`, `type`, `font`). One exported item per file, no barrels.
- No comments in source.
- 4-space indent, single quotes, 140 columns (`.oxfmtrc.json`). `bun lint` runs type-aware with `--deny-warnings` (`.oxlintrc.json`). No disable comments; rules that are off are recorded in `docs/lint-rejected-rules.md`.
- Every user-visible change keeps: one h1, landmarks, visible `:focus-visible`, AA contrast, no horizontal scroll at 390px, full content under reduced motion, stills without WebGL, and every project and contact link in every world.
- PR and issue screenshots and videos go on GitHub itself: attach them with the GitHub CLI `--attach` flag (gh ≥ 2.99). `gh pr create|edit|comment` and `gh issue create|comment` accept repeatable `--attach './before.png#Alt text'`; reference the file in the body as Markdown, `![Before](./before.png)`, outside code spans, and gh swaps in the uploaded URL. This works in private repos, so never push media to a branch (`pr-media`, `media/*`, `pr-assets/*`) or to another repo. Never upload real user data. Uploading needs a user login (`gh auth login`); GitHub App installation tokens cannot upload attachments, so without a user login ask the owner to attach the media, never push it to a branch.

## Content rules

Always write "russia" and "russian" in lowercase, at the start of a sentence too (owner's rule).

The repo is public. Never publish: phone numbers, private email addresses, "open to work", private repository links or contents, machine hostnames, account names, ToolSense customers, issue numbers or internal metrics. Numbers on the page carry an "as of" date.

## Commands

- `bun install --frozen-lockfile`
- `bun run dev` / `bun run build` / `bun run start`
- `bun run check` runs `fmt:check`, `ts`, `lint`, `deadcode` (knip) and `cpd` (jscpd); `bun run fmt` formats
- `bun run test:e2e` runs Playwright (desktop 1440x900 and mobile 390x844) against the production build; run `bun run build` first. `bun test` is not used: there are no unit tests, and it would pick up the Playwright specs
- `ts`, `lint` and `build` run through Turborepo and are cached. Run checks only through these root scripts, never `tsc`, `bun check`, `bun lint` or `oxlint` directly.
- Commits follow Conventional Commits (commitlint on commit-msg). pre-commit runs lint-staged and `bun run ts`. Never use `--no-verify`.

## Skills

Project skills live in `.agents/skills` (mirrored to `.claude/skills`, pinned in `skills-lock.json`): frontend-design, web-design-guidelines, vercel-react-best-practices, vercel-composition-patterns, copywriting, ui-ux-pro-max, next-bundle-optimizer, seo-audit, schema, ai-seo.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
