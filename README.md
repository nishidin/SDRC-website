# SDRC website

Website of the Sustainable Design Research Consortium. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: all the content. Field notes open at `#field-notes`
- `css/site.css`: styles and phone, tablet and desktop layouts
- `js/site.js`: interactions. `js/film.js`: the lantern explainer
- `img/`, `fonts/`: photographs, posters, logo and the Anek typeface
- `_redirects`: sends old page addresses to the new sections
- `onewebmedia/`: put the report PDFs from the old site here, with the same file names

## Hosting on Cloudflare Pages

Connect this repository, leave the framework preset and build command empty, and set the output directory to `/`.
