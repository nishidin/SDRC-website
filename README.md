# SDRC website

Website of the Sustainable Design Research Consortium. Plain HTML, CSS and JavaScript, with no build step.

Everything that is published sits in `public/`:

- `index.html`: all the content. Field notes open at `#field-notes`
- `css/site.css`: styles and phone, tablet and desktop layouts
- `js/site.js`: interactions. `js/film.js`: the lantern explainer
- `img/`, `fonts/`: photographs, posters, logo and the Anek typeface
- `_redirects`: sends old page addresses to the new sections
- `onewebmedia/`: put the report PDFs from the old site here, with the same file names

## Hosting on Cloudflare Workers

`wrangler.jsonc` tells Cloudflare to publish `public/`. Connect the repository, name the project `sdrc-website`, leave the build command empty and keep the deploy command `npx wrangler deploy`. Every push to `main` goes live.
