# Rithyam Pathak — Portfolio

Static personal portfolio site built with plain HTML, CSS, and minimal JavaScript for GitHub Pages (`https://rithyam.github.io/`).

## Files

- `index.html` — Semantic single-page layout, Open Graph tags, and JSON-LD `Person` schema
- `styles.css` — Responsive layout with `prefers-color-scheme` light/dark support and accessible focus states
- `script.js` — Copy-to-clipboard button for the email address
- `assets/favicon.svg` — Site icon
- `sitemap.xml` & `robots.txt` — Search engine indexing files

## Before You Deploy (`[TODO]` Checklist)

1. **Resume PDF**: Add your resume file at `assets/Rithyam_Pathak_Resume.pdf` (or update the `href` on the "Download resume" button in `index.html`).
2. **Competitive Programming links**: Replace the `[TODO]` placeholder links in the Competitive Programming section of `index.html` with your Codeforces, LeetCode, and InterviewBit profile URLs (and remove `aria-disabled="true"`).
3. **Headshot (optional)**: Replace the placeholder `<svg>` in `index.html` with `<img src="assets/headshot.jpg" alt="Rithyam Pathak, backend software engineer" width="140" height="140">` (or delete the `<figure class="hero-photo">` block if you prefer no photo).
4. **Open Graph image (optional)**: Add a `1200x630` preview image at `assets/og-image.png` and uncomment the `og:image` meta tag in `index.html`.
5. **StoryFy link (optional)**: Add a repo or demo link in the Featured Project card if you have one to share.

## Local Preview

Run any static file server from this directory:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages (`rithyam.github.io`)

This site has no build step. Push the contents of this directory to the root of your `rithyam/rithyam.github.io` repository:

```bash
git clone https://github.com/rithyam/rithyam.github.io.git
# Copy these files into the cloned repo root, replacing the old portfolio files
git add -A
git commit -m "Replace portfolio with updated static site"
git push origin main
```

In your GitHub repository settings under **Pages**, confirm the source is set to **Deploy from a branch** (`main` / `(root)`).
