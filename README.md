# Cornerstone Church website

A static clone of [cornerstoneaz.com](https://cornerstoneaz.com), ready for GitHub Pages.

Each page is a standalone HTML file with its CSS and JavaScript inline. There is no build step. Images live in `assets/img/`.

| Page | File |
| --- | --- |
| Home | `index.html` |
| I'm New / Times & Location | `iam-new.html` |
| About / Beliefs / Leadership | `about.html` |
| Adults | `adults.html` |
| Kids | `kids.html` |
| Give | `give.html` |
| Contact | `contact.html` |
| Watch Live | `live.html` |
| Not found | `404.html` |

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

The header, footer and styles are copied into every page. A change to the menu or the colors must be made in all nine HTML files (a find-and-replace across `*.html` works).

The contact form doesn't send anything yet. Connect it to a form service such as Formspree to receive messages.
