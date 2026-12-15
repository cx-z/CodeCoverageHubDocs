# CodeCoverageHubDocs

**English** | [简体中文](README.zh-CN.md)

The independent public documentation website for [CodeCoverageHub](https://github.com/cx-z/CodeCoverageHub), an open-source iOS / LLVM and Android / JaCoCo runtime coverage platform.

Website: **https://cx-z.github.io/CodeCoverageHubDocs/** · [Chinese](https://cx-z.github.io/CodeCoverageHubDocs/zh/)

Built with VitePress: bilingual guides, local full-text search, sitemap, canonical / language links and GitHub Actions deployment. This repository contains static documentation only; it does not run or connect to a coverage service.

## Local development

Use Node.js 24+ and pnpm 11.25.0 (the exact version is recorded in `package.json`). From this repository root:

```bash
pnpm install --frozen-lockfile
pnpm docs:dev
pnpm docs:build
pnpm docs:preview
```

The project-site base is `/CodeCoverageHubDocs/`; use the URL printed by VitePress. Build output is `docs/.vitepress/dist`, excluded from Git. The production build rejects unresolved internal Markdown links.

## Deployment

In GitHub **Settings → Pages → Build and deployment**, select **GitHub Actions**. Push to `main` or run the workflow manually. The build installs locked dependencies, builds and uploads the site; a separate job deploys it to the `github-pages` environment. Pull requests build without deploying.

No personal access token or custom deployment secret is required. The deployment job receives only Pages / OIDC permissions; repository contents remain read-only. The first run can wait for repository / environment approval if configured by the owner.

For a custom domain, change `origin` and `base` in `docs/.vitepress/config.mts`, update absolute links in `docs/public/llms.txt` and documentation, and configure GitHub Pages / DNS together. Subpath `robots.txt` is intentionally omitted: it cannot control the domain-root crawler rules.

## Editing and ownership

- English lives in `docs/`, Simplified Chinese in matching `docs/zh/` routes. Keep both languages and their navigation aligned.
- Add a concrete title and description to each page. Update navigation in `docs/.vitepress/config.mts` and the compact `llms.txt` when needed.
- The website owns architecture, concepts and integration order. Link to authoritative component docs for exact commands, API fields and compatibility. Avoid duplicating whole manuals.
- Do not commit runtime configuration, credentials, logs, device IDs, collected data or one-off verification records.
- Search uses a generated local index; there is no external search service or analytics integration.

See [AGENTS.md](AGENTS.md) for agent reading routes and maintenance rules. Component licenses remain in their own repositories; this initial documentation repository does not add or change a license grant.
