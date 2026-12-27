## Context

The handoff currently requires owner approval before implementation, archive and publication. The owner has now explicitly authorized autonomous commits, pushes, pull request creation and merging, and asks for a low-interaction process that uses OpenSpec for each feature.

## Goals / Non-Goals

Goals: keep every change spec-driven, create an auditable proposal and implementation commit, verify the implementation, open and merge a pull request autonomously, then archive the completed change.

Non-goals: change product rules, bypass branch protections, create credentials, alter repository visibility or licensing, or deploy a live application as part of this policy change.

## Decisions

1. Work one feature at a time from a branch based on an up-to-date `main`.
2. Create and strictly validate the OpenSpec proposal, design, delta specs and tasks before implementing. Commit these as a distinct proposal commit.
3. Resolve ordinary design choices autonomously using confirmed project direction, existing specs, established defaults and reversible decisions. Record assumptions and alternatives in the proposal/design. Do not wait for owner review as a routine gate.
4. Implement only the change scope. Mark tasks complete only with evidence. Run the required checks for the touched code and validate OpenSpec again. Commit implementation separately from the proposal.
5. Push the branch, self-review the complete diff and commit sequence, open a pull request, address CI and review findings, and merge when required checks pass. Do not wait for a human approval unless repository policy requires it.
6. After merge, archive the OpenSpec change and commit the archive to `main`. If repository protection prevents a direct archive push, use a small follow-up pull request and merge it under the same authorization.
7. Report the merged PR, commits, checks, assumptions and remaining gaps. Keep live deployment, repository visibility/license changes and security-policy changes outside this authorization unless specifically requested.

## Risks / Trade-offs

Autonomous decisions can encode a poor assumption. Keep decisions explicit and reversible where possible; distinguish confirmed product direction from proposed rules and preserve follow-up questions in docs. Required status checks and branch protection remain authoritative.

## Open Questions

None block adoption. If CI, credentials or repository protection prevents an authorized step, report the concrete blocker and request only the access or decision needed to continue.
