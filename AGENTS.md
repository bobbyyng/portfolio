# AGENTS.md

## Git workflow

Long-lived branches are only `dev` and `main`.

- `dev` is the integration branch. All feature work lands here.
- `main` is the release branch. It changes only when the user asks to release.

### Feature work

1. Start from the latest `dev` (`git fetch` and branch off `origin/dev`). Do not branch from `main` or from another feature branch.
2. Use a short-lived branch named for the change (for example `bobby/blog-mastra-notes`).
3. When the work is finished and the user asks to open a pull request, target `dev`.
4. After the PR is merged, delete the feature branch. Do not leave extra long-lived branches.

Do not merge or push to `main` as part of finishing a feature.

### Committing

- Do not create git commits automatically after making changes. Leave edits uncommitted and wait until the user explicitly asks you to commit.

### Release

Only when the user explicitly asks to release:

- Merge `dev` into `main`, or cherry-pick the specific commits they name onto `main`.
- Open that as a pull request into `main` unless they ask to push `main` directly.

If they do not say "release", leave `main` unchanged.

## Testing

Do not open a browser, preview, or Computer Use session to test the site. The user will test UI and page changes themselves.

## Cursor Cloud specific instructions

### Overview

This is a Next.js 16 portfolio website with an integrated AI chatbot (XAI/Grok). Single-service architecture — only the Next.js dev server is needed.

### Environment

`.cursor/environment.json` configures Cloud Agent install (`npm install`) and a `dev` terminal (`npm run dev` on port 3000). No Dockerfile or database is required.

### Running the app

- `npm install` — install dependencies (idempotent; re-run after pulls)
- `npm run dev` — starts dev server on port 3000
- `npm run build` — production build
- `npm run lint` — ESLint (uses `eslint` directly, not `next lint`)

See `README.md` for full documentation.

### Gotchas

- **Native bindings**: Tailwind CSS 4 depends on `@tailwindcss/oxide` and `lightningcss`, both of which require platform-specific native `.node` binaries. If `npm install` does not install optional dependencies correctly (known npm bug: https://github.com/npm/cli/issues/4828), you may need to run `npm install @tailwindcss/oxide-linux-x64-gnu lightningcss-linux-x64-gnu` explicitly after `npm install`.
- **XAI_API_KEY**: The AI chat feature (`/chat`, `/api/chat`) requires a `XAI_API_KEY` environment variable set in `.env.local`. Without it, chat messages send but receive no AI response. The rest of the site works fine without this key.
- **ESLint**: The codebase has a few pre-existing lint warnings/errors (unused vars, `no-explicit-any`). These are in the existing code, not introduced by agents.
- **No database**: All data is file-based (JSON + MDX in `content/`). No database setup required.
- **Discord webhook**: Hardcoded in `lib/send-discord-msg.tsx`. Optional; failures are caught silently.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
