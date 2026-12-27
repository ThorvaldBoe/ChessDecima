# Game rules and decisions

Status: setup and non-pawn pseudo-move/catalogue milestones implemented, 27 December 2026. Gameplay is not implemented. **Confirmed** means user direction; **implemented setup/movement** is the archived contract; **proposed v0** means a recommended gameplay hypothesis; **later** means optional.

## Confirmed product concept

- 10 files × 10 ranks (100 squares), conventional alternating light/dark board.
- Keep all regular chess piece types and counts in the back rank: two rooks, two knights, two bishops, one queen, one king.
- Add two random special pieces to each back rank, drawn from a catalogue. Both sides get the same two types in corresponding positions, so neither gets a different starting army.
- Preserve chess as the recognizable foundation; checkmate is the intended objective; randomness changes setup, not the game's move rules.
- Client-only browser game, human versus adjustable-strength bot. No human multiplayer, backend, or accounts; GitHub Pages as initial host.
- OpenSpec for development. Working title Chess Decima.

## Implemented setup contract

- Ten files and ranks, conventional back-rank pieces, ten pawns per side, fixed special slots d/g and White to move.
- Both sides have the same ordered pair of distinct special types. Catalogue v1 selection order is Archer, Jester, Lancer, Rider, Scout, Sentinel, Spearman.
- A uint32 seed and `xorshift32-rejection-v1` algorithm version reproduce the same setup. The setup descriptor stores the seed, setup/catalogue/algorithm versions, active pair and all placements.
- The browser provides a read-only preview, seed controls and catalogue pages. Pure pseudo-move candidate generation exists for orthodox non-pawn types and the seven initial special types. It classifies quiet moves and captures, checks board bounds and occupancy, and stops blocked rays. It does not enforce king safety or legal turns. Pawns, attack/check detection, checkmate and gameplay remain unimplemented.
- Sentinel v1 follows the catalogue table and leaps exactly two squares in any of eight directions. This resolves the conflicting earlier color-bound sentence in favor of the explicit movement table.
- See the archived OpenSpec change `2026-12-27-bootstrap-decima` for exact behavior and test vectors.

The implemented setup uses ten pawns per side, yielding 20 pieces per army and 40 pieces total.

## Proposed v0 defaults (working assumptions)

These defaults are not confirmed product constraints. The implementation agent resolves them from this handoff, records selected values in the relevant OpenSpec design, and keeps experimental alternatives configurable when practical.

Coordinates a–j, ranks 1–10, white advances toward increasing rank; white starts on ranks 1/2, black on 10/9. a1 is dark. Mirror the same file arrangement across the horizontal center; both bishops have opposite square colors. White moves first. Back rank:

```text
file   a b c d e f g h i j
black  R N B X Q K Y B N R   rank 10
       p p p p p p p p p p   rank 9
          six empty ranks
       P P P P P P P P P P   rank 2
white  R N B X Q K Y B N R   rank 1
```

X, Y represent two distinct catalogue entries; order matters. Fix d/g initially; randomizing placement is a later selectable policy (see below). The illustration uses uppercase labels for both sides for clarity, not notation. A board preview may show symbols or accessible labels for color.

Select two distinct eligible types uniformly without replacement. Use a stable, versioned catalogue order and documented deterministic PRNG, taking order as assignment to d/g. Example: pool of n gives n(n−1)/2 unordered pairs and n(n−1) ordered setups. With 20 types that is 190 unordered or 380 ordered configurations. A seed identifies setup, not the bot's entire game. Version the rules/catalogue/seed algorithm to keep old share URLs reproducible or report incompatibility explicitly.

### Ordinary play

- Alternate one legal move each turn. Cannot pass, capture own pieces or expose/leave one's king in check. No king capture. A king threatened with no legal move is checkmated; unthreatened side with no legal move is stalemated (draw).
- Standard non-pawn movement unchanged except board boundaries. Rook slides orthogonally, bishop diagonally, queen both, knight leaps (2,1), king steps one square in eight directions.
- Pawns advance one empty square forward and capture one diagonally forward onto an enemy. Proposed first-move option: 1, 2 or 3 forward from original pawn rank with every traversed square vacant and pawn unmoved. Once moved, only a single forward advance. Two-square-only is the comparison variant.
- With six empty ranks rather than four, a three-square advance lets either side reach a central rank on turn one. It crosses 50% of the initial inter-pawn gap, like a normal two-square move on 8×8. It could increase overextension, first-move advantage or complexity; test rather than assume better.
- Proposed extended en passant: only immediately after a multi-square advance, the opposing pawn may move diagonally forward to any *crossed* empty square it could capture, removing the just-advanced pawn from its actual final square. Result must leave its own king safe. E.g. after white e2–e5, a black pawn on d4 may capture to e3, or a black pawn on f5 may capture to e4, if otherwise legal. The right expires after any other move.
- Promotion is mandatory on opponent's back rank. Proposed choice of Q/R/B/N or either active special type, never king/pawn; no inactive pieces. Promotion immediately changes piece type and may give check.
- Proposed castling: king from f1 to c1 with rook a1→d1, or f1→i1 with rook j1→h1; same on rank 10. King/selected rook must be original, unmoved; all squares between them empty; king not in check and cannot cross/end on any attacked square. Check the final simultaneous position as well, including attack patterns with screens. Losing castling rights on original rook capture/king or rook movement is permanent. No restored rights from promotion. Review alternate castling lengths before locking this in.
- Proposed draw policy: stalemate, automatic threefold repetition, 100 halfmoves without pawn move or capture (50 full moves), and known dead positions (at minimum bare kings). Do not assume orthodox insufficient-material tables apply to special pieces. Repetition identity includes side to move, arrangement/types/colors, castling rights, legal en passant availability, relevant pawn first-move rights, and ruleset. Clarify automatic versus claim-based draws. Checkmate should take precedence on terminal move.
- The attack detector must reflect *capture*, not quiet movement rules. Include pinned attackers following standard king-safety principles; test occupancy-sensitive screen/jump attacks, king moves and castling transit with king occupancy consistent with the scenario. Applying a move (including en passant, promotion or castling) must validate resulting king safety.
- Use unambiguous coordinate notation initially (e.g. e2-e5, f1-i1, a9-a10=Rider); conventional SAN is optional. Preserve history for undo, repetition and saved games.

## Alternative starting positions (future experiment)

K and Q remain e/f; rooks a/j; standard pieces preserve relative order. Place one special on each side among N/B:
- d/g (royal guards, current v0 proposal)
- c/h (inner flanks)
- b/i (outer flanks)
- independently randomize each position, giving 3×3 = 9 placement pairs. With 20 specials and distinct ordered types, 3,420 setups.
- edge placement (outermost specials) was discussed but conflicts with corner-rook castling; defer unless separate rule design.

Ensure bishops retain opposite square colors, or explicitly revise that constraint. Independent slot selection can violate it; with strict opposite-color bishops, filter eligible placements (five of the nine symmetric combinations, or derive/test rather than assuming all nine). Use the 3,420 count only for unrestricted placements, not the filtered policy.

## Future modes

Random is the core. Consider fixed pair, draft (each chooses one shared type), custom pair, daily deterministic UTC-date setup, or random positions. Shared seed links may allow asynchronous comparison against bots, not networked human play. No gameplay randomness or online ranking in MVP.

## Questions for playtesting

- Two vs three-square pawn openings; castling and en passant effects; fixed versus randomized slots; active-pieces-only promotion.
- Does initial randomization reduce rote opening preparation while producing meaningful adaptability?
- Are certain pairs too dominant, slow, or biased toward White? Compare first-player win rates, draws, game lengths, repeated patterns, and piece mobility.
- Record variant/version and both sides' settings when comparing outcomes. Human usability matters as much as engine statistics.
