# Preserve headline spacing on mobile

## Why
At narrow viewport widths, the landing page hides the desktop line break in its two-part hero headline. Without a whitespace node after that break, the words `chess.` and `A` touch together and read as one string.

## What Changes
Preserve a normal word space between the two hero headline phrases when CSS hides the desktop line break. Keep the existing desktop two-line composition and heading text unchanged.

## Acceptance
- At wide widths the headline remains two lines as before.
- At narrow widths, hiding the line break leaves a visible space between `chess.` and `A`.
- A focused landing-page regression test catches removal of the spacing.

## Non-goals
No change to headline wording, font sizes, page layout, piece artwork or navigation.
