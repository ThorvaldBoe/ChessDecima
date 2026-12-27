# legal-play Specification

## Purpose
Defines versioned pure game state, legal moves, attacks, special moves, history and terminal outcomes.
## Requirements
### Requirement: Versioned configurable ruleset and immutable game state
The engine SHALL create a serializable game from a setup descriptor and a validated versioned ruleset; defaults SHALL define pawn first-move distances 1/2/3, crossed-square en passant, active-special promotion, long castling, automatic threefold repetition, a 100-halfmove draw and bare-kings dead position.

#### Scenario: Default and configurable rules
- **WHEN** a game is created with no ruleset override
- **THEN** its state records the documented v0 defaults and identical setup/rules input creates identical initial state.
- **WHEN** a valid configurable ruleset omits a pawn opening distance or disables optional en passant, castling or special promotion
- **THEN** generated moves reflect that setting and the setting is retained in the game state.
- **WHEN** an invalid distance, threshold or unsupported ruleset version is supplied
- **THEN** game creation returns an explicit validation error.

### Requirement: Pawn movement and promotion
The engine SHALL generate legal one-square pawn advances, configured unobstructed first advances from the original rank, one-square diagonal captures, and mandatory promotion on the opponent's back rank to an allowed orthodox non-pawn or active special type.

#### Scenario: First-move advances
- **GIVEN** a pawn with first-move eligibility on its original rank
- **WHEN** all traversed squares are empty
- **THEN** configured advance distances are available; an occupied traversed square blocks that and all longer advances.
- **GIVEN** a pawn that has already moved
- **WHEN** it later occupies its original rank in a constructed position
- **THEN** it can advance only one square forward.

#### Scenario: Pawn captures and promotion choices
- **GIVEN** an opposing non-king piece one forward diagonal away
- **WHEN** legal moves are generated
- **THEN** the pawn may capture it, and it may not capture a friendly piece or a king.
- **GIVEN** a pawn can reach the opponent's back rank
- **WHEN** legal moves are generated
- **THEN** every legal destination on that rank has one move for each allowed promotion choice and no unpromoted move.

### Requirement: Extended en passant
The engine SHALL allow an immediately subsequent opposing pawn to capture a pawn that advanced multiple squares on the first move by moving diagonally forward to any crossed, empty square, and SHALL remove the advanced pawn from its final square.

#### Scenario: Any crossed square may be captured
- **GIVEN** a white pawn advances from e2 to e5 and a black pawn is on d4 or f5
- **WHEN** Black's legal moves are generated
- **THEN** it may capture to its respective crossed square e3 or e4 and the white pawn on e5 is removed when applied.
- **GIVEN** any intervening non-pawn move or an occupied crossed square
- **WHEN** en-passant candidates are generated
- **THEN** the expired or blocked capture is absent.

### Requirement: Capture-based attacks and legal king safety
The engine SHALL detect attacks from capture patterns and current occupancy independently of legal moves, count attacks by pinned pieces, exclude king capture as a legal move and reject any move leaving the mover's king attacked.

#### Scenario: Pinned attacker still attacks
- **GIVEN** an opposing piece is pinned to its king but its capture pattern reaches the moving king's square
- **WHEN** check or king-safe legal moves are evaluated
- **THEN** the pinned piece counts as attacking and a move into its attack is excluded.

#### Scenario: Capture pattern differs from quiet movement
- **GIVEN** an Archer, Lancer or pawn attacks a square according to its capture rule
- **WHEN** the engine queries attacks on that square
- **THEN** it uses the capture rule (Archer exactly distance two without a screen, Lancer orthogonal capture ray, pawn forward diagonal), not the piece's quiet destinations.

#### Scenario: Self-check and king capture
- **GIVEN** a non-king move exposes its king to an attack or a candidate would capture the opposing king
- **WHEN** legal moves are generated
- **THEN** the exposing move and every king-capture move are absent.

### Requirement: Long castling and permanent rights
When enabled, the engine SHALL support king f1/f10 to c or i with rook a/j to d/h, requiring original unmoved king and rook, empty between-squares, and unattacked start, transit and final king positions; relevant rights SHALL be permanently lost on king or home-rook movement or capture.

#### Scenario: Legal castle and rights loss
- **GIVEN** a clear and unattacked path with intact original rights
- **WHEN** the king's legal moves are generated
- **THEN** the matching long castle move is available and applying it moves both king and rook atomically.
- **GIVEN** an original king or relevant rook has moved, or the rook was captured on its home square
- **WHEN** the king returns or a replacement rook reaches its home square
- **THEN** that castle remains unavailable.

#### Scenario: Castle through or into attack
- **GIVEN** the king begins in check, crosses an attacked square, or the final simultaneous castle position leaves it attacked
- **WHEN** castle candidates are filtered
- **THEN** the castle is absent; attack tests use king occupancy at each transit square and the actual final rook/king occupancy.

### Requirement: Checked immutable application and history
The engine SHALL accept only a currently legal move, update all position state atomically, retain ordered position snapshots, and support exact one-ply undo without mutating prior game states.

#### Scenario: Apply and undo
- **GIVEN** a legal normal, capture, en-passant, promotion or castle move
- **WHEN** it is applied and then undone
- **THEN** the restored position, side, rights, pawn eligibility, en-passant state and halfmove clock equal the pre-move state.
- **GIVEN** an illegal, stale or malformed move
- **WHEN** it is applied
- **THEN** the engine returns an explicit error and the input state remains unchanged.

### Requirement: Terminal and automatic draw outcomes
The engine SHALL report check, checkmate, stalemate, automatic repetition, halfmove-limit and bare-kings outcomes; checkmate SHALL take precedence over every draw. Repetition identity SHALL include side, piece types/colors/locations, castling rights, legal en-passant availability, relevant first-move pawn rights and full ruleset identity.

#### Scenario: Mate and stalemate
- **GIVEN** the side to move has no legal move and is attacked
- **WHEN** outcome is evaluated
- **THEN** it is checkmate with the opposing side as winner.
- **GIVEN** the side to move has no legal move and is not attacked
- **WHEN** outcome is evaluated
- **THEN** it is a stalemate draw.

#### Scenario: Automatic draw thresholds
- **GIVEN** the current position has occurred the configured number of times, the halfmove clock reaches its configured limit, or only both kings remain
- **WHEN** outcome is evaluated after checkmate/stalemate assessment
- **THEN** the corresponding automatic draw is reported.
- **GIVEN** same board arrangement but different turn, rights, legal en-passant availability, relevant pawn eligibility or ruleset
- **WHEN** repetition identities are compared
- **THEN** the positions are distinct.
