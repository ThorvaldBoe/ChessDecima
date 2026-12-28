# Proposal: Add local pass and play

## Why
Chess Decima currently supports one human against the local computer. Players sharing a device need a way to play each other without a server or account.

## What Changes
Add same-device pass and play as a selectable mode while retaining computer play as the default. Both modes use the same legal engine, setup seed, board, history, promotion, outcome and save flow. Pass and play never starts or requests a bot worker. Saves remember the mode; legacy saves default to computer play.

## Assumptions and non-goals
- “Pass and play” means two people alternate on the same device; it does not conceal the board between turns.
- The board remains White-at-bottom in both modes, avoiding an unexpected rotation after every move.
- Difficulty and player-color controls apply only to computer play.
- No online play, networking, accounts, privacy screen, or engine-rule changes.

## Impact
- `browser-game`: selectable local modes and turn/input behavior.
- `game-save`: persist mode and retain compatibility with existing saves.
