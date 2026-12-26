# vitaliiyehorov.dev

Personal landing page of Vitalii Yehorov. One Next.js 16 app at the repo root, deployed on Vercel. English only, single page.

## Stack

- Next.js 16.5 (App Router, Cache Components, React Compiler), React 19.3, TypeScript 7 strict, Tailwind CSS 4 (styles in `src/app/globals.css`).
- three.js for the live scene, loaded lazily on the client after idle. 6,561 instanced bricks form one object per chapter and fly between objects as the page scrolls. Each chapter is a `[data-fleet]` section with its own background colour; `src/fleet/constant/fleet-scenes.constant.ts` holds its framing, light and palette, and the object is fitted to that section's `[data-fleet-slot]` box.
- `public/fleet/<scene>.bin` holds the bricks of one object (gzip, 16 bytes per brick, decoded in `read-formation.util.ts`). `public/fleet/<scene>.avif` is the still of the same object, framed at 1.3 times the scene's `half` extents. After changing a `.bin`, `half`, light or palette, render its still again.
- Scene options: `floor` draws the ground shadow, `flight` sets how far bricks scatter on the way in (`0` moves whole cubes), `pin` holds the object in place on landscape screens while the chapters around it scroll.
- iOS Safari: nothing with its own colour may be `fixed` or `sticky` near a screen edge, or Safari paints a flat bar over it. There, chapters scroll without a sticky pane, the canvas is moved by a scroll timeline and reaches 90px past both bars (Safari 26.4 and later), and `start-fleet.util.ts` gives the page the colour of the chapter under the status bar.
- The canvas sits between the chapter title and the copy. Without JavaScript, WebGL or motion, on very slow graphics, or before an object has loaded, the still shows instead.
- Bun 1.5.0 for install, scripts, format, lint and type check (`bun fmt`, `bun lint`, `bun check`); Next.js and Playwright run on Node 24, so `src/` uses no Bun APIs. Read the version-matched Next.js docs in `node_modules/next/dist/docs/` before relying on memory for a Next API.

## Conventions

- Files live at `src/<module>/<type>/<kebab-name>.<type>.ts(x)` (types: `component`, `util`, `constant`, `type`, `shader`, `font`). One exported item per file, no barrels.
- No comments in source.
- Server components by default. `'use client'` only for the canvas (`fleet-stage`) and the motion toggle.
- Explicit, flat JSX with copy inline in the section that renders it. No config arrays mapped into JSX for content.
- 4-space indent, single quotes, 140 columns (`.oxfmtrc.json`). `bun lint` runs type-aware with `--deny-warnings` (`.oxlintrc.json`). No disable comments; rules that are off are recorded in `docs/lint-rejected-rules.md`.
- Every chapter sets `--paper`, `--text` and `--len` (title width in em) in `src/app/globals.css`. One font: Bricolage Grotesque. Titles must fit one line at 390px and copy must never sit under a title.
- Every user-visible change keeps: one h1, landmarks, visible `:focus-visible`, AA contrast, no horizontal scroll at 390px, full content under reduced motion, stills without WebGL.
- PR and issue screenshots and videos go on GitHub itself: attach them with the GitHub CLI `--attach` flag (gh ≥ 2.99). `gh pr create|edit|comment` and `gh issue create|comment` accept repeatable `--attach './before.png#Alt text'`; reference the file in the body as Markdown, `![Before](./before.png)`, outside code spans, and gh swaps in the uploaded URL. This works in private repos, so never push media to a branch (`pr-media`, `media/*`, `pr-assets/*`) or to another repo. Never upload real user data. Uploading needs a user login (`gh auth login`); GitHub App installation tokens cannot upload attachments, so without a user login ask the owner to attach the media, never push it to a branch.

## Content rules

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
