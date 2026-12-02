# Vrushti Shah — Portfolio

A plain HTML / CSS / JavaScript website. No build step, no dependencies to install.
Vercel serves it as-is with the default settings.

## What is in this folder

```
index.html            page shell, menu, footer, SEO tags
favicon.svg           the "VS" icon
css/base.css          colours, fonts, header, menu, buttons, footer
css/sections.css      sections, grids, detail pages, mobile layout
js/data-about.js      About page text, timeline, skills, interests
js/data-work.js       the 6 projects (text, cover, video, gallery pages)
js/data-concepts.js   the 6 "If I Were to Strategise" concepts
js/render.js          builds Home, About, Work, Strategise, Connect
js/detail.js          builds the project / concept / interest pages
js/app.js             menu, smooth scrolling, back-to-top
images/               all photos (covers, portrait, concept renders,
                      images/dior/ magazine pages, images/sootrae/ deck slides)
videos/               everywhere.mp4, strings.mp4, lakme.mp4, manyavar.mp4
```

Fonts (Cormorant Garamond and Manrope) load from Google Fonts, so nothing to install.

## Put it on GitHub

Upload the CONTENTS of this folder (index.html, css, js, images, videos, ...) to the
root of your repo, not the folder itself. GitHub's web uploader accepts about 100 files
per batch and 25 MB per file, so upload in a few batches (for example: the code files,
then images/, then images/dior/, images/sootrae/, then videos/).

## Deploy on Vercel

Add New → Project → import the repo → keep the default settings (Framework: Other) → Deploy.

## Updating later

* Text: edit js/data-about.js, js/data-work.js or js/data-concepts.js on GitHub.
* A photo or video: upload a new file with the same name.
* A video over 25 MB: upload it to YouTube/Vimeo and paste the embed link into
  `embed: ''` for that project in js/data-work.js.
* A new project: copy one block in js/data-work.js and add its cover image.
* Dior magazine / SOOTRAE deck: shown as a swipeable strip from the `gallery` list.
  To also show a button to a PDF or Canva link, fill in `link: { label, url }`.

If a file is missing the page shows a neat placeholder instead of a broken image.
