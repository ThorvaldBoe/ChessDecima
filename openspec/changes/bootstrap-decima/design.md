## Context

Greenfield handoff. The product will use symmetric random additions to a standard chess-style army on a larger board. First milestone proves setup, deterministic selection and deployment compatibility. It does not implement legal play.

## Goals / Non-Goals

Goals: clean engine/React separation, stable reproducible setup, responsive read-only board, simple build/test pipeline. Non-goals: game engine search/legality, rules beyond setup, full graphical piece artwork, backend, networked opponents, publication.

## Decisions (draft)

1. One Vite/React/TypeScript package, pure engine modules and Vitest. Node 24 LTS, package lock, npm scripts. Alternative Blazor WASM not selected for this draft because a native TS browser worker can share engine modules.
2. Coordinates a–j/1–10; row-major array or equivalent explicit indexing; white on 1/2, black on 10/9. Each side has R N B X Q K Y B N R plus ten pawns. X/Y identical by file and distinct. a1 dark. Board preview shows full 10×10 square grid, both colors, special labels and definitions.
3. Version the catalogue (v1 draft eligible order by stable ID: archer, jester, lancer, rider, scout, sentinel, spearman) and setup algorithm. Validate catalog identities, duplicate entries and minimum 2 eligible entries. Generate two ordered distinct entries with a documented seeded algorithm; pick fixed known-answer vectors during implementation and commit them. Prefer a well-defined uint32 seed and reject unsupported versions/input without silently falling back. New random seed generated outside pure engine (e.g. browser crypto); same seed/ruleset/catalog means identical arrangement. No movement is legal in the preview; clarify its status.
4. Keep setup controls small: show/edit seed, generate another, display both special descriptions, clear errors for invalid inputs. Optionally update the query URL with version and seed; if implemented, unit-test parsing and invalid data. Full sharing workflow is deferred. Use original generic labels or licensed pieces, not ambiguous same symbol for pawn/special. Include keyboard-accessible controls and square labels.
5. Use a Vite relative base or build-time base and test actual production files under /ChessDecima/. No history deep links, external runtime service, or live deployment in this change. Document commands for later CI.

## Risks / Trade-offs

- Catalogue revisions could break historical seeds; version and preserve ordered IDs or explicitly reject unsupported versions.
- Fixed d/g slots simplify testing but may be less varied; defer placement optimization.
- No move logic means this is a preview rather than playable. No rules inferred solely from UI.
- Mobile grid and unusual labels may be hard to understand; keep sizing and piece guide accessible.
- Static base errors may pass local dev; require subpath production smoke.

## Open Questions

Resolve the provisional defaults above from the handoff, including catalogue eligibility and preview presentation. Final rules for pawns, castling and draws remain open for named later proposals; they are not needed by this milestone.
