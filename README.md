# Sudarshan B S — Digital Marketing Portfolio

A responsive, dependency-free static website. Content and profile photo are based on the two supplied portfolio archives. The layout is original, inspired by the reference site's section structure. No invented revenue, client reviews, or employment dates.

## Preview locally
Open `index.html` in a browser, or run `python -m http.server 8000` from this folder and open http://localhost:8000.

## Publish using GitHub Pages
1. Create a public GitHub repository, e.g. `portfolio` (or `YOUR-USERNAME.github.io` for a root site).
2. Upload the contents of this folder, not the folder or ZIP itself. Keep `assets/` intact.
3. Commit the files to `main`.
4. Open repository Settings → Pages → Build and deployment → Deploy from a branch.
5. Choose `main` and `/ (root)`, then Save.
6. Open the live URL shown by GitHub Pages. For a project repository it normally follows `https://YOUR-USERNAME.github.io/portfolio/`.

## Customize
- `index.html`: copy, projects, links, metadata and structured data.
- `styles.css`: colors, layout and responsive breakpoints.
- `script.js`: navigation, project filters and mailto enquiry form.
- `assets/profile-photo.jpg`: original portrait.

The contact form opens the visitor's email app; it does not collect or send data from a backend. To receive submissions directly, integrate a form service and add an appropriate privacy notice. Before publishing, confirm contact details and permission to publicly show project associations. Add verified case studies, metrics and screenshots when available. Add a canonical URL and absolute Open Graph image URL once your domain is known. Project links and employment details were preserved from the supplied files, not independently verified.

## Skillfloor case study
Click the Skillfloor card to open skillfloor.html. All ten screenshots are in assets/skillfloor/. Confirm permission to publish internal reporting screenshots before uploading to a public repository.

## V3 update
Upload all files and nested assets from this archive to the same GitHub Pages publishing directory. Ten evidence images use local descriptive JPG filenames. The header CTA opens LinkedIn. Project cards use domain favicons fetched by the browser from Google with brand-name fallback; these are not verified full logos.

## V4 image fix
The original portrait and all ten evidence thumbnails are embedded in the HTML as data URLs. The screenshot viewer also uses the embedded image. Original JPG files are retained for direct links and future editing. Upload index.html, skillfloor.html and case.js together with the remaining files.
