# Layout and UX polish

## Why
The landing page, catalogue and game setup contain useful information, but dense destination text, large gaps and repeated game cues make key actions harder to scan, especially on phones.

## What Changes
- Keep file and rank coordinates visible and readable on every move-guide diagram.
- Give catalogue diagrams and names more room; group quiet and capture coordinates compactly and align cards to a consistent height.
- Tighten the landing hero's gap between its copy and board/setup preview.
- Place side, difficulty and Start game together first, with catalogue and seed inside a compact native disclosure.
- Show the turn status and next action once, and make move history more visually prominent.

## Assumptions and non-goals
- Existing coordinate labels are present and need clearer sizing and regression coverage, not a new coordinate system.
- Catalogue cards remain navigational and their movement/capture destination information stays available.
- Advanced setup settings remain accessible on desktop and mobile; a native `details` disclosure is the reversible default.
- No engine, rules, setup data, save format, navigation, or bot behavior changes.

## Impact
- `piece-catalogue-experience`: guide coordinates and catalogue card layout.
- `browser-foundation`: landing hero spacing.
- `browser-game`: responsive setup controls, status hierarchy and move-history presentation.
