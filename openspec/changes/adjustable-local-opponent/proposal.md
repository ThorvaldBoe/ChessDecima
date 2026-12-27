# Proposal: adjustable local opponent

## Why
The interactive board currently plays a deterministic baseline legal move in a worker. The product direction calls for a useful local opponent with adjustable strength, but there is no control to choose a challenge level yet.

## What changes
- Add three named presets: Beginner (existing deterministic baseline), Casual (bounded one-ply evaluation), and Challenging (bounded alpha-beta search).
- Let the player select a preset before starting/restarting a game and show the active preset during play.
- Keep every reply in the existing module worker, choose only from engine-generated legal moves, and apply the response through `applyLegalMove` on the main thread.
- Bound search by depth and node count. Order captures and promotions first; return the best completed legal candidate if the budget ends.
- Keep results reproducible for the same game state and preset. Search evaluates both colors with a versioned-in-code material table and small center/advancement terms; special pieces start at one shared provisional value pending playtesting.

## Assumptions and trade-offs
- The preset labels describe relative effort, not Elo. No skill rating is claimed.
- Search is deterministic and node-bounded rather than wall-clock-bounded, so a preset has a stable work ceiling across runs. Devices may take different time to complete it.
- Search uses the existing legal generator and state transitions. Shallow search does not project future threefold repetition; live game outcomes remain fully adjudicated by the game engine.
- Beginner remains available as a low-pressure deterministic choice. Casual and Challenging are deliberately modest until browser-device measurements guide deeper budgets.
- The owner authorized autonomous milestone work, merge and deployment. No confirmation is needed for these reversible preset/search defaults.

## Non-goals
Persistence, share links, networking, human multiplayer, clocks, Elo calibration, engine rule changes, catalogue value changes, remote computation and additional piece types.

## Validation
Test preset determinism and legal fallback, bounded search, favorable tactical choices on fixtures, worker request metadata and stale response handling, then run the full test/typecheck/build suite and strict OpenSpec validation.
