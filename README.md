# kevinbenson.in

Source for my personal website, hosted free on GitHub Pages at **https://kevinbenson.in**.

## What's in here

| File | What it is |
|---|---|
| `index.html` | The whole page: intro, about, gallery, contact |
| `style.css` | Colours, fonts and layout |
| `gallery.js` | Opens photos full-screen when clicked |
| `photos/` | Gallery photos |
| `404.html` | Shown when someone visits a page that doesn't exist |
| `CNAME` | Tells GitHub Pages to use the domain `kevinbenson.in`. Don't delete it |
| `.nojekyll` | Tells GitHub to publish the files as they are, with no build step |

## Editing the site

Look for `EDIT ME` comments in `index.html`. Change the text, commit, and the live site updates in about a minute.

## Adding a photo

1. Resize it to about **1600 px wide** and keep it **under 500 KB**. A free tool like https://squoosh.app works well.
2. Put it in `photos/`.
3. In `index.html`, copy one `<figure>` block in the gallery and change `src`, `alt` and the caption.
4. Delete the `sample-*.svg` blocks once you have your own photos.
