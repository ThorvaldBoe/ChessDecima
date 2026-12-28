# Game rules and decisions

Status: setup, catalogue, legal-play engine, interactive board, four local bot presets, landing page and versioned local save/share implemented. Bot evaluation is provisional and is not Elo-calibrated. **Confirmed** means user direction; **implemented** means covered by an archived OpenSpec contract; **configurable v0** means implemented engine defaults that remain open to playtesting; **later** means optional.

## Confirmed product concept

- 10 files × 10 ranks (100 squares), conventional alternating light/dark board.
- Keep all regular chess piece types and counts in the back rank: two rooks, two knights, two bishops, one queen, one king.
- Add two random special pieces to each back rank, drawn from a catalogue. Both sides get the same two types in corresponding positions, so neither gets a different starting army.
- Preserve chess as the recognizable foundation; checkmate is the intended objective; randomness changes setup, not the game's move rules.
- Client-only browser game, human versus adjustable-strength bot. No human multiplayer, backend, or accounts; GitHub Pages as initial host.
- OpenSpec for development. Product name: Tenfold Chess.

## Implemented setup contract

- Ten files and ranks, conventional back-rank pieces, ten pawns per side, fixed special slots d/g and White to move.
- Both sides have the same ordered pair of distinct special types. Catalogue v1 selection order is Archer, Jester, Lancer, Rider, Scout, Sentinel, Spearman. Catalogue v2 appends Acrobat and is the default for new setups; v1 remains available for old saves and links.
- A uint32 seed and `xorshift32-rejection-v1` algorithm version reproduce the same setup. The setup descriptor stores the seed, setup/catalogue/algorithm versions, active pair and all placements.
- The browser provides a scrollable landing page, square illustrated setup preview, seed controls, special-piece pages and playable human-versus-local-opponent games. Board input is accepted only from engine legal moves; the UI shows destinations, supports either color, promotion, outcome, history, restart and undo of a human decision. Beginner, Casual, Challenging and Expert worker presets use deterministic engine legal moves with bounded search. Search values and labels are provisional; no Elo claim is made. The active game is versioned, saved locally and replay-validated when restored; seed links share setup and catalogue version only.
- The pure engine separates pseudo-move candidates from legal move filtering; it implements pawn rules, capture-based attacks, king safety, check/checkmate/stalemate, special moves, history, undo and automatic draw outcomes.
- Sentinel v1 follows the catalogue table and leaps exactly two squares in any of eight directions. This resolves the conflicting earlier color-bound sentence in favor of the explicit movement table.
- A pure `decima-v0` game engine generates legal moves, applies immutable transitions, detects check/checkmate/stalemate, supports undoable position history and adjudicates automatic draws. The browser game uses this engine as its only move authority.
- Configurable `decima-v0` defaults are first pawn advances of 1/2/3 squares, crossed-square extended en passant, long castling from f to c/i, promotion to Q/R/B/N or either active special, automatic threefold repetition, 100 halfmoves and bare-kings dead-position detection. These are implemented defaults, not immutable owner-confirmed product constraints.
- See the archived OpenSpec change `2026-12-27-bootstrap-decima` for exact behavior and test vectors.

The implemented setup uses ten pawns per side, yielding 20 pieces per army and 40 pieces total.

## Configurable v0 defaults (working assumptions)

These defaults are not immutable product constraints. They are implemented as the versioned `decima-v0` ruleset, are configurable where practical, and remain subject to playtesting.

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
- Pawns advance one empty square forward and capture one diagonally forward onto an enemy. The v0 first-move default allows 1, 2 or 3 forward from original pawn rank with every traversed square vacant and pawn unmoved. Once moved, only a single forward advance. Two-square-only is a configurable comparison variant.
- With six empty ranks rather than four, a three-square advance lets either side reach a central rank on turn one. It crosses 50% of the initial inter-pawn gap, like a normal two-square move on 8×8. It could increase overextension, first-move advantage or complexity; test rather than assume better.
- The v0 extended en-passant default applies only immediately after a multi-square first advance. The opposing pawn may move diagonally forward to any *crossed* empty square it could capture, removing the just-advanced pawn from its final square. The result must leave its own king safe. E.g. after white e2–e5, a black pawn on d4 may capture to e3, or a black pawn on f5 may capture to e4, if otherwise legal. The right expires after any other move.
- Promotion is mandatory on the opponent's back rank. The v0 default allows Q/R/B/N or either active special type, never king/pawn or inactive pieces. Promotion immediately changes piece type and may give check.
- The v0 long-castling default moves the king from f1 to c1 with rook a1→d1, or f1→i1 with rook j1→h1; same on rank 10. King and selected rook must be original and unmoved; all squares between them empty; the king cannot start in check or cross/end on an attacked square. The final simultaneous position is checked as well. Rights are permanently lost when the original king or relevant rook moves or that rook is captured on its home square.
- The v0 automatic draw policy is stalemate, threefold repetition, 100 halfmoves without pawn move or capture, and bare kings. Orthodox insufficient-material tables are not assumed for special pieces. Repetition identity includes side to move, arrangement/types/colors, castling rights, legally available en passant, relevant pawn first-move rights, active specials and ruleset. Checkmate takes precedence over draw thresholds.
- The attack detector reflects *capture*, not quiet movement rules. It includes pinned attackers following standard king-safety principles. Move application (including en passant, promotion or castling) validates resulting king safety. The first ruleset implements bare kings as its conservative dead-position case; broader dead-material combinations remain later work.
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
