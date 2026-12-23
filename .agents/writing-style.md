# Writing for developers

Start with a decision the reader has to make. "Should I keep this failing test?" gives them a reason to read about testing. A definition of a test doesn't.

Use plain language and address the reader directly. Name the recommendation, explain why, then change one detail in the example to show when the advice changes. If you say "it depends," tell the reader what it depends on.

For example, a test that checks the order of two private helper calls might get in the way of a refactor. A test that checks whether a customer is charged before an order is confirmed protects a decision the customer cares about. Both check order. The difference is who can observe it.

Distinguish what you measured, what you expect, and what you prefer. A passing test supports a claim about the case it exercised. Say which case. Give readers a way to check it themselves.

Use first person for your own experience or a view the named author has confirmed. Don't invent a story, quotation, or result for someone else. Introduce hypothetical examples as scenarios.

Keep the conversational explanation in the guide. Give the agent direct instructions about the task, decisions and stopping conditions.
