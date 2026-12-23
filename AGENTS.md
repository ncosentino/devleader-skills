# Maintaining Dev Leader Skills

- Follow the [contributor walkthrough](CONTRIBUTING.md). Keep one implementation per globally unique kebab-case name. Keep drafts outside discovery paths.
- Distinguish explicit workflows from reusable skills in both metadata files. Never rely on a host's invocation policy as authorization to write externally.
- Update the human guide, indexes and plugin list together. Keep host-specific details in the [compatibility matrix](docs/compatibility.md).
- For reader-facing prose, follow the [writing style](.agents/writing-style.md). For skill changes, use the [guide maintenance notes](.agents/writing-docs.md).
- Use `package.json` as the version source. Match declared manifest versions and refresh the lockfile when changing the package.
- Run `npm run check` before committing. Local checks do not establish host compatibility.
- Document only available installation routes as working. Label planned routes and unverified behavior explicitly.
