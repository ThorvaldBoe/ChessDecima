## 1. Review and scaffold

- [x] 1.1 Resolve stack, v1 setup defaults and catalogue from project context; amend artifacts to document the selected assumptions.
- [x] 1.2 Validate the change with installed OpenSpec CLI and resolve validation errors.
- [x] 1.3 Commit proposal artifacts separately before product implementation.
- [x] 1.4 Scaffold React / Vite / strict TypeScript and Vitest; commit lockfile and scripts for dev, test, typecheck and build.

## 2. Pure setup engine

- [x] 2.1 Define coordinates, dimensions, color and piece types, setup descriptor and catalogue metadata.
- [x] 2.2 Implement versioned seeded ordered selection, validate input, and build mirrored ranks with full pawn rows.
- [x] 2.3 Test 100 squares, 40 pieces, counts, coordinates, mirror invariants, unused squares, unique eligible types, seed vectors, input immutability, invalid inputs and serialization.

## 3. Preview UI

- [x] 3.1 Render responsive, coordinate-labeled board preview with distinguishable pieces, no move interaction, accurate status and special-piece guide.
- [x] 3.2 Implement valid seed entry/new seed generation and invalid-input feedback using engine API.
- [x] 3.3 Verify keyboard controls, narrow viewport readability and agreement between board and guide.

## 4. Verification

- [x] 4.1 Configure static output and verify the production index references app assets under /ChessDecima/.
- [x] 4.2 Run tests, typecheck, build and production browser smoke; document commands and results.
- [x] 4.3 Validate OpenSpec again and reconcile implementation with scenarios; present verification, rule decisions and remaining gaps.
- [x] 4.4 Self-review the diff, open and merge the pull request after required checks pass, then archive the completed change on main.
