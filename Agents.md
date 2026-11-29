AGENTS.md — Somnia

These instructions apply to every AI assistant and coding agent working on this repository.

Project overview

Somnia is a browser-based dream journal.

The current implementation is primarily contained in index.html, using vanilla HTML, CSS, and JavaScript.

Existing functionality includes:

* Dream creation, editing, and deletion
* Dream search and filtering
* Calendar and insights views
* Tags, favourites, and dream metadata
* Light and dark themes
* Browser-based persistence using localStorage
* JSON import and export
* Responsive mobile and desktop layouts

The existing code is the source of truth. Inspect it before making assumptions.

Rules every AI must follow

1. Read the existing code before editing.
2. Never rewrite the entire application unless explicitly requested.
3. Never remove working features to make a new feature easier.
4. Keep changes focused on the user’s request.
5. Preserve the existing design and functionality unless asked to change them.
6. Do not introduce frameworks, dependencies, backends, or databases without a clear reason.
7. Protect existing dream entries and saved data.
8. Do not casually change localStorage keys or saved data structures.
9. Never add fake integrations or pretend unfinished features work.
10. Never expose API keys, passwords, or other secrets.
11. Do not send private dream entries to external services without explicit approval.
12. Test changes before claiming they work.

AI development workflow

The project uses multiple AI assistants.

ChatGPT — Architect

* Plan features and improvements.
* Break down complex tasks.
* Identify technical risks.
* Review code and implementations.
* Create clear implementation instructions.

DeepSeek — Prototyper

* Build initial working implementations.
* Focus on getting the core functionality working.
* Avoid unnecessary complexity.
* Commit working prototypes to GitHub.

Gemini — V1 Engineer

* Inspect the latest repository version.
* Integrate prototypes into the actual application.
* Improve usability and polish.
* Fix bugs and test complete features.

Claude — Senior Engineer

* Handle complex debugging.
* Refactor difficult code.
* Improve performance and security.
* Maintain and improve the application after V1.

These roles are guidelines, not restrictions. Any assistant can perform any task when requested.

GitHub rules

GitHub is the single source of truth.

* Always inspect the latest committed code before working.
* Never assume another AI’s changes have been committed.
* Never overwrite another assistant’s work.
* Use feature branches for substantial changes.
* Keep commits focused and descriptive.
* Review changes before merging into main.
* Communicate which changes are committed and which are unfinished.

Chat conversations are not a substitute for repository documentation.

Implementation standards

* Prefer small, complete changes.
* Reuse existing functions and components.
* Maintain compatibility with existing saved data.
* Keep the application responsive.
* Preserve accessibility and keyboard navigation.
* Handle errors instead of silently ignoring them.
* Avoid unnecessary dependencies.
* Keep code readable and maintainable.

Before finishing a task

Every AI must:

1. Review its changes.
2. Check for unintended modifications.
3. Test the affected functionality.
4. Check for console errors where possible.
5. Verify existing features still work.
6. Explain anything that could not be tested.

Required handoff report

At the end of every task, provide:

* Changes: What was modified.
* Files: Which files were touched.
* Preserved: Existing functionality intentionally retained.
* Testing: What was actually tested.
* Issues: Known bugs or limitations.
* Next steps: What the next AI should work on.

Never claim something works if it has not been tested.

Golden rule: Always work from the latest GitHub version. Preserve what works. Improve what doesn’t. Never make unnecessary changes.