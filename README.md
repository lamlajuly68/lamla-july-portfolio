# Lamla July - Portfolio

A static portfolio site (no build step).

## Files
- `index.html`: page structure and content
- `styles.css`: all styling, including dark and light themes
- `script.js`: contact form, count-up numbers, scroll reveal, image viewer, theme switch, tooltips
- `images/`: thumbnails (`name.jpg`) and full-size versions (`name-full.jpg`) used by the image viewer

## Run it
Open `index.html` in a browser. For best results use a local server, for example `python3 -m http.server`.

## Things to finish
- CV button: in `index.html`, set the `href` of `#cv` to your PDF, for example `href="Lamla-July-CV.pdf"`.
- Hosting: upload the whole folder to Netlify, GitHub Pages or any static host.
- Contact form: it opens the visitor's email app (mailto). For a real form, connect a service such as Formspree.
- Light mode: the switch in the menu changes `data-theme` on `<html>`; palettes are at the top of `styles.css`.
