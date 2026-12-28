# Initial Codex prompt

We are building Tenfold Chess, an original expanded chess variant. Read AGENTS.md, README.md, all files under docs/, and openspec/config.yaml. Inspect the repository and the supplied draft OpenSpec change at openspec/changes/bootstrap-decima.

Use the installed OpenSpec workflow. First verify its initialization and validate the draft against the actual CLI. If it is not initialized, initialize it for Codex without overwriting the supplied change. Follow AGENTS.md's autonomous method: make a proposal commit, implement in a separate commit, verify, open and merge a pull request, then archive without routine approval pauses.

Summarize the proposal, architecture, and implementation scope. Call out unconfirmed rules or technical assumptions, especially the initial catalogue and placement policy. Choose and document reasonable reversible bootstrap defaults from the handoff, keeping later gameplay rules out of scope.

Apply only bootstrap-decima: a static React/TypeScript/Vite foundation, pure deterministic 10×10 setup engine, and read-only board preview. Do not start multiplayer, gameplay, bot search, persistence or later roadmap changes in this milestone. Include focused automated tests and verify dev, typecheck, test and static build (including a repository subpath). Report results and gaps. After checks pass, self-review and merge the pull request, then archive the change. Do not publish a live deployment without separate authorization.

For later changes, follow the OpenSpec workflow in AGENTS.md: propose, review, implement, verify, archive. Keep experimental rules configurable, and prioritize a playable, polished browser prototype over premature architecture.
