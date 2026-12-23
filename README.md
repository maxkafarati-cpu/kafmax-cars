# Kafmax Cars

A showcase of real cars, with a film that plays as you scroll. Plain HTML, CSS and JavaScript, hosted on Cloudflare.

- `public/app.js`: the cars, their facts, the words on each card and the WhatsApp number (top of the file)
- `public/index.html`: the headings, the film captions and the site name
- `public/style.css`: colours are on the second line
- `tools/film.mjs`: turns the clips in `source/clips` into the scroll film
- `tools/photos.mjs`: prepares the car photos from `source/photos`
- `CREDITS.md`: where every picture, clip and sound came from

`source/` is not in this repository. Get the originals from the links in `CREDITS.md`.

To change the name, replace "Kafmax" in `public/index.html` and `public/app.js`.

Publish from this folder: `node ../publish.js "What changed"`
