# Design: Static Open Graph preview

## Chosen approach
Add `og:type`, `og:title`, `og:description`, `og:url` and `og:image` to `index.html`. The image URL is an absolute HTTPS URL at `https://thorvaldboe.github.io/TenfoldChess/social-preview.png`. Place `social-preview.png` under `public/` so Vite copies it to the Pages artifact root while the URL includes the project subpath.

Create a 1200×627 landscape preview in the existing dark forest green and warm ivory palette. Use an original, clean illustration of the 10×10 board and chess pieces, with no baked-in text; HTML metadata supplies the share title and description. Keep it under 5 MB and in PNG format.

The tags stay in the initial static HTML. React metadata updates are rejected because LinkedIn's crawler needs metadata before client-side code executes. Twitter-specific tags are unnecessary for this LinkedIn use case; the Open Graph fields are also broadly understood.

## Validation
Check the generated PNG dimensions and size. Run strict OpenSpec validation, test suite, typecheck and production build. Inspect `dist/index.html` for the exact absolute metadata and confirm Vite emits the image at `dist/social-preview.png`.
