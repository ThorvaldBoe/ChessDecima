# Adopt autonomous feature delivery

## Why

Chess Decima should follow a repeatable development method without routine owner checkpoints. The owner explicitly authorizes the agent to create commits, push feature branches, open and merge pull requests, and archive completed OpenSpec changes.

## What Changes

- Define a staged OpenSpec lifecycle for every feature and cross-cutting change: proposal, implementation, verification, pull request, merge, and archive.
- Require separate proposal and implementation commits, with the change pushed and reviewed against its own scope.
- Authorize the agent to make ordinary reversible product and technical decisions from project context, recording assumptions and unresolved follow-up items instead of pausing for routine approval.
- Require evidence-based verification and a self-review before merge. Continue through CI fixes and archive after merge without waiting for a human review.
- Preserve limits around protected branches, credentials, destructive external changes, repository visibility or licensing, and live deployment where separate authorization is still required.

## Capabilities

### New Capabilities

- `project-workflow`: Repeatable autonomous OpenSpec proposal, implementation, review, merge and archive process.

### Modified Capabilities

None. This change documents the development method; it does not alter game behavior.

## Impact

Updates persistent agent instructions, the README workflow, OpenSpec context, roadmap and implementation plan. No application code or gameplay rules change.
