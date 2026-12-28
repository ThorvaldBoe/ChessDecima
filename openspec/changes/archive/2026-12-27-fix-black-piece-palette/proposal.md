# Proposal: Fix black piece artwork palette

## Why
The published game board renders black pieces with the same pale fill as white pieces. The two armies are difficult to tell apart visually, especially on a phone.

## What Changes
Set each piece SVG's four palette variables from its color prop, and cover both palettes plus the rendered black setup army with regression tests. Existing color classes remain available for board and coordinate styling.

## Scope
Make the SVG illustration's color explicit for both piece colors so every surface that renders a piece shows a dark filled black piece with light details, and a pale filled white piece with dark details. Add regression coverage for the rendered palette values and board color props.

## Product impact
This corrects visual identity for existing pieces. It does not change setup, game rules, piece shapes, or navigation. Keep the accessible color names and board descriptions intact.

## Assumption
The screenshot is from the current published game and shows the regression on the interactive board. The same palette contract applies to setup previews, guides, and catalogue illustrations.

## Risks and trade-offs
Setting palette variables on each SVG makes the color contract independent of inherited wrapper classes and selector order. It duplicates the palette values in the component, but keeps the color mapping close to the rendered artwork and makes it directly testable.
