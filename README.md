# Gabriel Lisboa — Personal Portfolio

Zero-build, bilingual (`EN` / `PT-BR`) personal portfolio for **Gabriel Bonuccelli Heringer Lisboa** (*Staff Data Scientist & Machine Learning Engineer*), ready to push directly to **GitHub Pages**.

## Key Features
- **Interactive Particle Network Hero**: High-DPI HTML5 Canvas constellation with cursor proximity connections and automatic light/dark palette adaptation.
- **Live Bilingual Switch (`EN | PT`)**: Instant client-side translation across all sections, modals, credential cards, and case studies.
- **Light & Dark Mode Toggle**: Reference cool-silver/navy theme by default + one-click dark slate theme persisted via `localStorage`.
- **Interactive Skill Cards & 2-Column Modals**: Grayscale-to-color hover logos that open detailed production application & framework tables.
- **Expandable Experience & Education Cards**: Clickable dark charcoal credential cards toggling quantified impact highlights.
- **Filterable Projects & Research + Case Study Pages**: Animated sliding pill filter (`All | Projects | Research`), hover slide-up `"Note:"` drawers, and dedicated deep-dive pages via `project.html?id=<slug>`.
- **Printable Executive CV (`cv.html`)**: Print-ready 2-page CV view with one-click *Save / Print as PDF* (or swap in a static PDF).

## Quick Customizations

All text, metrics, links, skills, roles, and case studies live in **[`js/data.js`](js/data.js)**:

1. **Add your headshot photo**:
   - Place your photo at `assets/images/profile.jpg`
   - Update `photoUrl: "assets/images/profile.jpg"` in `js/data.js`
2. **Link a static PDF resume instead of `cv.html`** *(optional)*:
   - Place your PDF at `assets/Gabriel_Lisboa_CV.pdf`
   - Update `cvUrl: "assets/Gabriel_Lisboa_CV.pdf"` in `js/data.js`
3. **Receive contact form submissions via Formspree** *(optional)*:
   - Paste your Formspree URL into `formspreeEndpoint` in `js/data.js` (otherwise it opens a pre-filled `mailto:` draft and copies the message to the visitor's clipboard).

## Deploy Directly to GitHub Pages

To publish at **`https://el-gabri.github.io/`**:

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/el-gabri/el-gabri.github.io.git
git push -u origin main
```

Then in GitHub go to **Settings -> Pages**, ensure **Source** is set to **Deploy from a branch (`main` / `/ (root)`)**, and your site will be live within ~60 seconds.
