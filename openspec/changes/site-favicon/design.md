# Design: Vector knight favicon

Use one self-contained SVG in `public/favicon.svg`, with a rounded forest-green field and a simplified warm-ivory knight bust. Keep the horse head, eye and pedestal legible at 16 px. Reference it in `index.html` using Vite's `%BASE_URL%` token so the production link resolves under `/TenfoldChess/` and the development server root.

## Validation
Check the rendered SVG at 16 px and 32 px, confirm the production HTML link resolves to an emitted file at the project subpath, and run tests, typecheck, build and strict OpenSpec validation.
