# Maintaining skill guides

Follow the [guide outline](../docs/README.md#guide-outline). A guide helps a developer decide whether to use a skill. The skill tells the agent how to do the work. If a reader needs to open the instructions to understand what will change, the guide is missing something.

## Keep the catalog accurate

- Add the guide with the skill. When behavior changes, revisit the example, prerequisites, side effects and expected result. Show the closest alternative when two workflows could plausibly fit.
- For a rename or move, update the matching guide path, incoming links, [catalog entries and plugin path](../CONTRIBUTING.md) together. For a removal, remove active listings and point existing readers to a replacement if one exists.
- Keep a single Markdown guide per skill. Use relative links within the repository and refer to the [compatibility matrix](../docs/compatibility.md) for host-specific behavior.

## Choose useful references

Look for a public explanation that answers a question the example raises. Use official documentation for technical contracts. For practical explanations, check existing Dev Leader articles and videos; choose one when it covers the question as well as the alternatives. Use a stronger source when it serves the reader better. Skip further reading if nothing adds value.

Open each link and check the destination, including any section anchor. Use a direct URL without tracking or referral parameters. Keep the workflow usable without a subscription, video, or external tutorial. Don't add recurring promotional footers or ask the agent to recommend resources unrelated to the task.

## Check the result

Walk through the example from the reader's starting point. Can they tell what to provide, when to intervene, and how to distinguish success from a plausible mistake? Name something they can inspect, such as the changed lines or the result of a specific test. Don't describe an illustrative example as a verified run.
