# Cornerstone Church website

A static clone of [cornerstoneaz.com](https://cornerstoneaz.com), ready for GitHub Pages.

The whole site is one file, `index.html`, with all styles, scripts and images (as embedded data) inside it. There is no build step and nothing else to upload.

Each page is a section of that file. The part of the address after `#` picks which one shows, so the back button and bookmarks work:

| Page | Link |
| --- | --- |
| Home | `#/` |
| I'm New / Times & Location | `#/iam-new` |
| About / Beliefs / Leadership | `#/about` |
| Adults | `#/adults` |
| Kids | `#/kids` |
| Give | `#/give` |
| Contact | `#/contact` |
| Watch Live | `#/live` |

Links to a spot within a page add the spot's name, e.g. `#/about/team` or `#/iam-new/times`.

## Preview locally

```sh
open index.html
# or serve it like GitHub Pages does:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then pick the branch and the `/ (root)` folder.
4. Save. The site appears at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

`.nojekyll` tells GitHub Pages to serve the files as they are, without running Jekyll.

## Editing notes

Each page lives in a `<main class="page" data-route="...">` block in `index.html`. To add a page, copy one of those blocks, give it a new `data-route` and `data-title`, and link to it with `href="#/<route>"`.

Photos are embedded as `--img-*` variables at the top of the `<style>` block. To swap one, replace its `data:image/jpeg;base64,...` value (or point it at an image URL).

The contact form doesn't send anything yet. Connect it to a form service such as Formspree to receive messages.
