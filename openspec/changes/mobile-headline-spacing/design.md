# Design: responsive hero headline spacing

Keep the existing `<br>` used for the desktop headline and include an explicit JSX whitespace node after it. At the narrow breakpoint the `<br>` is hidden, so the whitespace separates both phrases. At desktop line start, HTML collapses leading whitespace after a line break, preserving the current composition without adding a layout-specific duplicate headline.

Extend the landing render regression test to assert the space remains in server-rendered markup after the break. This is a reversible, text-only fix; no new CSS or dependency is needed.
