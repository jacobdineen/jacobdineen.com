Site heavily adapted from: https://github.com/bchiang7/v4

Run `gatsby develop` to start the development server.

## After changing files in `static/`

- **CV or a slide deck** (`static/cv/JacobDineen_CV.pdf`, `static/slides/*.pdf`):
  run `npm run pdf-pages` (needs `pdftoppm` from poppler-utils) and commit
  the images it writes. The site shows these page images instead of
  embedding the PDF. If a PDF changes without them, the build warns and the
  page falls back to embedding the PDF.
- **A paper teaser** (`static/teasers/*.webp`): run `npm run teasers`. It
  writes the 400, 560 and 820px versions for teasers that are new or newer
  than their versions, and leaves the rest alone.
- **A paper PDF** (`static/publications/*.pdf`): add a `Link` header for it
  in `vercel.json` with `rel="canonical"` pointing at the original copy
  (usually `https://arxiv.org/pdf/<id>`). Without one, Search Console
  reports the file as "Duplicate without user-selected canonical".

Install packages with `yarn` (the repo uses `yarn.lock`).
