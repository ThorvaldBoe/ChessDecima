# project-workflow Specification

## Purpose
Defines the autonomous, evidence-based OpenSpec process for proposing, implementing, merging and archiving project changes.
## Requirements
### Requirement: OpenSpec lifecycle for each feature
Every feature or cross-cutting change SHALL have an OpenSpec proposal, design, delta requirements and tasks before implementation. The proposal and implementation SHALL be recorded in separate commits.

#### Scenario: Proposal before implementation
- **WHEN** a feature is started
- **THEN** its change artifacts are created and validated before product implementation begins
- **AND** a proposal commit exists separately from the later implementation commit.

### Requirement: Autonomous delivery
The agent SHALL proceed through implementation, verification, pull request creation, merge and OpenSpec archive without routine owner approval when the owner has authorized the autonomous method.

#### Scenario: Routine design choice
- **WHEN** a choice is not settled but can be made consistently with confirmed direction and existing constraints
- **THEN** the agent selects and documents a reasonable reversible default and continues
- **AND** the agent does not stop for routine approval.

#### Scenario: Merge and archive
- **WHEN** implementation checks pass and the pull request is self-reviewed with no unresolved blocker
- **THEN** the agent opens and merges the pull request under the owner's authorization
- **AND** archives the completed OpenSpec change after merge.

### Requirement: Evidence and repository safeguards
The agent SHALL report actual verification evidence and SHALL preserve repository protections and external boundaries that are outside the owner's stated authorization.

#### Scenario: Failed check or protected action
- **WHEN** a required check fails or a protected branch refuses an authorized operation
- **THEN** the agent attempts an in-scope fix or the authorized follow-up pull request
- **AND** does not bypass security protections, invent credentials, change repository visibility or licensing, or deploy live without separate authorization.

