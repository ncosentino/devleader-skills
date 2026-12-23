# Add a skill

Use Node.js 22.17 or newer and npm. From the repository root, run `npm ci` to restore the locked development tools. This does not install skills into an agent.

1. **Choose a name.** Use a globally unique lowercase kebab-case name, at most 64 characters. Create `skills/<category>/<name>/SKILL.md`. The following is an inline example, not an available skill:

   ```markdown
   ---
   name: summarize-change
   description: Summarize a selected change for a teammate without editing files.
   disable-model-invocation: true
   ---

   Ask which diff to read if the selection is ambiguous. Describe the behavior
   change and supporting evidence. If no diff is available, ask for one.
   ```

2. **Set discovery behavior.** Add `agents/openai.yaml` inside that skill:

   ```yaml
   interface:
     display_name: Summarize Change
     short_description: Explain a selected diff to a teammate
   policy:
     allow_implicit_invocation: false
   ```

   For reusable skills, omit both `disable-model-invocation` and `policy.allow_implicit_invocation`. Describe when the agent should and should not select the skill. A workflow can suggest an explicit skill to the user, not silently launch it.

3. **Keep the workflow portable.** Store optional references, scripts and assets inside the skill and link them relatively. State dependencies and what to do if a tool, shell, companion skill or delegation is unavailable. Ask for confirmation before external writes. Keep project configuration separate from installation; introduce shared setup only for a concrete need.
4. **Write the guide.** Use the [guide outline](docs/README.md#guide-outline) for `docs/<category>/<name>.md`. Follow the [writing style](.agents/writing-style.md) and [guide maintenance notes](.agents/writing-docs.md). Link the guide from the guide index. Create `skills/<category>/README.md` if needed and link that category from the [category index](skills/README.md).
5. **List the skill.** Use relative Markdown links to `SKILL.md` from both the root and category READMEs. For the example, use `skills/engineering/summarize-change/SKILL.md` and `summarize-change/SKILL.md` respectively. Replace empty-state wording as appropriate. Add `./skills/engineering/summarize-change` to the `skills` array in the [plugin manifest](.claude-plugin/plugin.json).
6. **Verify.** Run `npm run check`. Expect the catalog count to increase by one and all tests to pass. Review the guide links and example manually. Record actual host behavior separately in the [compatibility matrix](docs/compatibility.md).
