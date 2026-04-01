Question: The product manager asks for transactions to update automatically without a page refresh. Would you use WebSockets, polling, or Server-Sent Events — and why?

Answer: I would choose Server-Sent Events for this use case unless the product requires true bi-directional interaction, in which case WebSockets becomes appropriate.

Question: A senior engineer proposes adding Redux to this codebase. A colleague says it is unnecessary. Where do you stand, and what would drive your decision?

Answer: I would not add Redux by default. I would introduce it only when the app’s state complexity clearly justifies centralized state management, since Redux adds boilerplate, indirection, and mental overhead.
