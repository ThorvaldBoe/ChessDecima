# Design: adjustable local opponent

## Search boundary
Keep the engine unchanged and pure. Add an engine-independent search module that consumes `GamePosition`, active specials and `Ruleset`, calls the engine's `getLegalMoves` / `applyMoveUnchecked`, and returns a move that came from the root legal list. Do not mutate `GameState` or use a second move implementation.

Beginner calls the current deterministic setup-seed/ply selector. Casual evaluates legal root successors with material and positional terms. Challenging uses negamax alpha-beta to a shallow fixed depth with a strict node budget. Capture and promotion ordering improves useful pruning. At budget exhaustion return the best move from the last fully evaluated candidate, or the first root legal move as a guaranteed fallback.

Use stable move ordering and deterministic tie breaks. Score from side-to-move perspective: orthodox material values, a single provisional shared value for every special, modest center occupancy and pawn advancement. Mate scores dominate material; stalemate and implemented simple dead/halfmove draw cases score zero. Future repetition is not projected because it depends on complete path history and search is intentionally shallow.

## Worker protocol and UI
Extend each typed worker request with a validated preset ID; echo request ID and game revision with the move and optional completed-node count. Reject unknown presets to the baseline choice and return an explicit error only if the input cannot produce a legal root move. Keep all work in the module worker. Restart/unmount termination and main-thread legal revalidation remain unchanged.

The new-game panel exposes Beginner, Casual and Challenging. Store the selected preset in React state, include it in each request, and display it beside the active side/turn. Selection is disabled during a game and takes effect on restart, matching the existing color control.

## Budget and compatibility
Search is finite by maximum depth and expanded-node count, without a timer. Begin with shallow limits suitable for the 10×10 branching factor (Casual one ply, Challenging two plies and a modest node cap); fixture timing and interactive smoke tests may lower these limits. Worker stays bundled with Vite's module-worker syntax and has no runtime service dependency.

## Risks
The special-piece value and positional bonuses are provisional heuristics. Two-ply search can still miss long tactics, and different devices have different latency for a node ceiling. Search must preserve the engine's legal special moves and avoid claiming measured player skill.
