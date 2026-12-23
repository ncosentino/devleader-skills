# Agent compatibility

These are planned routes, not installation instructions or support claims. Use one installation method per agent to avoid duplicate entries. Installing skills should not configure a project.

| Host | Planned delivery | Invocation to test | Update to test | Status |
| --- | --- | --- | --- | --- |
| Claude Code | Plugin marketplace | `/devleader-skills:<name>` | Refresh plugin and reload | Unverified |
| Codex | Plugin marketplace | `$<name>` or picker | Check plugin refresh on restart | Unverified |
| Copilot CLI | Plugin marketplace | Skill picker or name | Refresh marketplace, then update plugin | Unverified |
| VS Code | Plugin from source | Chat skill picker | Check editor plugin updates | Unverified |
| Gemini CLI | Category-scoped skill installation | Task prompt and activation approval | Reinstall category | Unverified |
| Generic Agent Skills host | Selected skill directories | Host picker or task prompt | Refresh installed copies | Unverified |

## Recording a smoke test

Use a clean profile after distribution is approved. Record the date, host version, collection revision, installation scope and exact steps here. Compare discovered names with the plugin list. Check explicit and automatic behavior separately, including a prompt that should not activate the skill. Exercise a bundled reference and missing prerequisite. Check upgrade and removal for stale or duplicate entries. Record failures and limits next to the result; only mark the route verified for the version actually tested.
