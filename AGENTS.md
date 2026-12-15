# Documentation website maintenance

1. Read README.md and the relevant page in both `docs/` and `docs/zh/` first.
2. Use `docs/resources.md` to route factual questions to the owning component's public documentation / knowledge entry. Read only the relevant slice before implementation code.
3. Keep English and Chinese paths, content and sidebar navigation aligned. Update the compact `docs/public/llms.txt` for responsibility / support changes.
4. This independent repository owns unified user documentation and deployment. Component repositories own exact contracts; do not copy full manuals or modify component implementations as part of website work.
5. Preserve internal mobile build scope, explicit uploads, per-Build analysis and conservative history. Android main-process Coverage Debug only; Go is not implemented. Source implementation does not establish publication, deployment or universal host acceptance.
6. Never commit runtime data, credentials, private configuration, device / build identifiers, internal logs or one-off verification notes. Root `blogs/` in the parent workspace is personal learning material and is outside this site's sources.
7. Run `pnpm docs:build` and verify navigation, language switching, search and deployed project-base assets for website changes. Do not ignore dead links. A custom domain requires coordinated base, canonical, sitemap, llms.txt and DNS changes.
