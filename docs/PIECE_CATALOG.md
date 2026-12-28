# Special piece catalogue — candidates

These names and movement rules are working definitions, not claims of mechanical novelty (some correspond to established fairy-chess pieces) or final art. A piece may be stronger than another: each side gets the same pair, so absolute parity across catalogue entries is not mandatory. First-move imbalance and stagnant or forced positions still matter.

## Eligible catalogue versions

Catalogue v1 contains Rider, Sentinel, Jester, Lancer, Archer, Scout and Spearman. Catalogue v2 appends Acrobat and is the default for new games. Both versions are fully playable, and v1 remains supported so existing saved games and seed links reproduce their original pair. Future types become eligible only after implementation and rule tests.

All moves below are symmetric in every indicated direction unless specified. Diagonal means equal absolute displacement on both axes, orthogonal means one zero axis. A slide must stop at blockers unless explicitly stated; a leap ignores intermediate squares but may not land on a friendly piece. 'Moves and captures' means the same destinations for empty/enemy endpoint respectively. Quiet move means no capture. King-safety restriction always applies.

| Piece | ID | Label | Rule | Initial value hypothesis |
|---|---|---|---|---:|
| Rider | rider | D | Leaps (±3,±1) or (±1,±3), moves and captures | 3.5 |
| Sentinel | sentinel | S | Leaps exactly two squares in any of eight directions, moves and captures | TBD |
| Jester | jester | J | Knight's leap or one diagonal step, moves and captures | TBD |
| Lancer | lancer | L | Slides any distance diagonally to empty squares; captures first opposing piece on an orthogonal ray with no intervening blocker | 5 |
| Archer | archer | A | Quiet moves one or two squares along the eight rays; captures exactly two along those rays; no jumping | TBD |
| Scout | scout | U | Quiet moves/captures one or two squares along the eight rays; no jumping | TBD |
| Spearman | spearman | P* | Quiet moves/captures up to three squares orthogonally; no jumping | TBD |
| Acrobat | acrobat | Ac | Leaps exactly three squares along any orthogonal or diagonal ray, moves and captures at the endpoint | 3.5 |

*Use an unmistakably non-pawn icon/label for Spearman in UI/notation, e.g. Sp instead of P. Names and multi-character labels need not fit conventional FEN/SAN; use stable IDs internally.

## Further candidates

| Piece | ID | Rule |
|---|---|---|
| Cannon | cannon | Slides like a rook to an empty square without crossing a piece; captures a target on an orthogonal ray with exactly one intervening piece of either color (the screen). No capture without a screen or through two screens. |
| Marshal | marshal | Rook + knight movement/capture. |
| Cardinal | cardinal | Bishop + knight movement/capture. |
| Guard | guard | One-square king-like move/capture, non-royal (can be en prise, captured or move into attack). |
| Elephant | elephant | One orthogonal step or diagonal leap exactly two squares, moves and captures. |
| Ghost | ghost | Bishop-like slide; passes friendly occupants without landing on them; stops at first enemy and can capture that enemy; cannot jump through enemies. |
| Assassin | assassin | Any-distance queen-like quiet slide; capture only adjacent enemy in any of eight directions. |
| Acrobat | acrobat | Leaps exactly three squares along any of the eight rays; moves and captures. |

The Sentinel leaps exactly two squares in any of the eight directions, following the explicit catalogue table. An earlier color-bound sentence conflicted with that table and is superseded by this v1 interpretation. Verify mobility and game balance. Cannon and Ghost introduce occupancy-dependent movement/attacks; add targeted tests including checks and discovered attacks before allowing selection. Tower was an earlier name for Cannon; use one ID rather than duplicate entries.

All eight v2 specials have original illustrations and catalogue overview/detail pages. Orthodox and special pieces share an original SVG illustration system on the preview board, live board and catalogue. Their shared movement primitives feed the pure legal-play engine, which filters king-unsafe moves. Each side receives the same selected pair.

The orthodox knight is drawn as a Staunton-inspired horse bust in side profile, seated on the same pedestal as the other pieces.

## Data-driven model guidance

Support move/capture modes separately, ray direction, exact or max distance, leap offsets, blocking policy and screen policy. Expand orientations deterministically and deduplicate destinations. Piece definition also contains stable ID, display name, light/dark assets or labels, player-facing instruction, evaluation estimate, catalogue eligibility/version. Do not introduce a DSL interpreter or dynamic executable definitions; use typed validated data and a small set of primitives.

Illustrative, not mandated exact schema:

```json
{
  "id": "rider",
  "name": "Rider",
  "label": "D",
  "estimatedValue": 3.5,
  "movement": [
    {"type":"leap","offset":[3,1],"symmetry":"all","mode":"both"}
  ]
}
```

```json
{
  "id":"lancer",
  "name":"Lancer",
  "label":"L",
  "estimatedValue":5,
  "movement":[
    {"type":"slide","offset":[1,1],"symmetry":"all","mode":"move"},
    {"type":"slide","offset":[1,0],"symmetry":"all","mode":"capture"}
  ]
}
```

For each newly enabled piece test empty-board destinations, edges, friendly/enemy endpoints, intervening blockers, move/capture asymmetry, check interaction and promotion. Generate movement guides from the same definitions as the engine; explain conditional captures in words as well as diagrams.

Initial ordinary values P=1, N=3, B=3.5, R=5, Q=10 (king not scored as finite material). Earlier Rider=3.5 and Lancer=5 estimates are hypotheses, not empirically calibrated weights. Derive missing provisional values from mobility/range and playtesting, then version evaluation separately.
