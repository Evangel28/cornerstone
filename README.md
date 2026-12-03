# Cornerstone Church website

A copy of [cornerstoneaz.com](https://cornerstoneaz.com) taken from the live site's own HTML, CSS, scripts, fonts and images, ready for GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| I'm New / Times & Location | `iam-new.html` |
| Who We Are | `about.html` |
| Adults | `adults.html` |
| Kids | `kids.html` |
| Get Connected / Ministries | `get-connected.html` |
| Give | `give.html` |
| Contact | `contact.html` |

Assets keep the live site's folder layout: `assets_website/` (CSS, JS, fonts, images, videos), `assets/` and `storage/` (series and event images).

## Changes from the live site

- Google Analytics, Google Tag Manager and Facebook Pixel tags are removed, so visits to this copy don't count as traffic on the church's real accounts.
- Links to pages not included here (Events, Students, Groups, Archive, Christmas and others) point to the live cornerstoneaz.com.
- "Watch Live" links go to cornerstoneaz.com/live, which redirects to the church's YouTube live stream.
- Files whose names contained `?` (from cache-busting URLs) were renamed, and the CSS was updated to match.

## Known differences when hosted elsewhere

- **Typekit fonts** (`use.typekit.net`) are licensed to cornerstoneaz.com and won't load on another domain; the browser shows fallback fonts in those spots.
- **Google Maps** uses the church's API key, which is likely restricted to cornerstoneaz.com.
- **Forms** (contact, search, 90-day challenge) still submit to cornerstoneaz.com, which will probably reject them from another domain.
- **Event lists and the countdown** show what was on the site on 2026-11-30; they don't update.

## Preview locally

```sh
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Go to **Settings → Pages** in the GitHub repo.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then pick the branch and the `/ (root)` folder.
3. Save. The site appears at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

`.nojekyll` tells GitHub Pages to serve the files as they are, without running Jekyll.
