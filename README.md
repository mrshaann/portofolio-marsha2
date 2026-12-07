# Annisa Marsha Portfolio — Static HTML/CSS/JavaScript

This project is a standalone static rebuild of the published Figma Sites portfolio:
https://form-tokens-17324564.figma.site/

## Files
- `index.html` — Home
- `about-me/index.html` — About Me
- `experiences/index.html` — Experiences
- `personal-project/index.html` — Personal Project
- `contact/index.html` — Contact
- `project.html?project=...` — Shared detail page for View More links
- `assets/css/style.css` — Responsive styling
- `assets/js/site.js` — Mobile navigation, active menu, reveal animations
- `assets/js/project-data.js` and `project-page.js` — Project detail content

## Run locally
Use VS Code Live Server or another static web server. Do not open nested pages directly with `file://` because the project uses root-relative URLs such as `/assets/...`.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. In Vercel choose **Add New → Project** and import the repository.
3. Framework Preset: **Other**.
4. Build Command: leave empty.
5. Output Directory: `.`.
6. Click **Deploy**.

No Node.js, package installation, or build step is required.

## Important asset note
The original Figma Sites page exposes its image and font assets publicly. This first build references those assets from the original `figma.site` asset host so the visuals can be used without changing the source images. Keep the original Figma Sites publication available. If you want the Vercel site to be fully independent of Figma, download the referenced images into `assets/images/` and update the `src` URLs in the HTML and `assets/js/project-data.js` to local paths.

## Editing
- Change page content in the relevant HTML file.
- Change colors, spacing, and typography in `assets/css/style.css` (CSS variables are at the top).
- Change detail page content and image lists in `assets/js/project-data.js`.
- Contact details are in `contact/index.html`.
