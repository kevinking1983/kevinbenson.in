# kevinbenson.in

Source for my personal website, hosted free on GitHub Pages at **https://kevinbenson.in**.

## What's in here

| Path | What it is |
|---|---|
| `index.html` | Home: intro, stats, about, interests, projects, journey, writing, certifications, contact |
| `blog/index.html` | The list of posts |
| `blog/jee-advanced/` | Post: Cracking JEE Advanced |
| `blog/building-rationmart/` | Post: Building RationMart |
| `blog/github-walkthrough/` | Post: My GitHub, walked through |
| `style.css` | Every colour, font and layout rule (colours are at the top) |
| `site.js` | Click-to-enlarge images, fade-in on scroll, footer year |
| `images/` | Project screenshots (WebP, each under 110 KB) |
| `404.html` | Shown for pages that don't exist |
| `CNAME` | Tells GitHub Pages to use `kevinbenson.in`. Don't delete it |
| `.nojekyll` | Publish the files as they are, with no build step |

## Editing

Search for `EDIT ME` comments to find text that still needs your input (research topic, email, LinkedIn, personal JEE details).
Edit a file on GitHub, commit, and the live site updates in about a minute.

## Adding a blog post

1. Copy one folder in `blog/` (e.g. `blog/jee-advanced/`) to a new name.
2. Change the title, description and text in its `index.html`.
3. Add a card for it in `blog/index.html` and in the "From the blog" section of `index.html`.

## Adding an image

Resize to about 1400 px wide, save as WebP or JPG under ~200 KB (https://squoosh.app works well), put it in `images/`, and use
`<img class="zoom" src="/images/name.webp" alt="what it shows" loading="lazy">` so it can be clicked to enlarge.
