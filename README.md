# Zafoor Clinic Website

Static, mobile-first, accessible marketing site for Zafoor Clinic.

## Run locally

- **Option 1: double-click** `index.html` in your file explorer (opens in your browser).
- **Option 2 (recommended): lightweight server**

```powershell
cd "C:\Users\shoba\OneDrive\Documents\Sample"
python -m http.server 5173
```

Then visit `http://localhost:5173`.

## Structure

- Multi-page HTML (`*.html`)
- Shared styling in `assets/css/styles.css`
- Modular scripts in `assets/js/`:
  - `main.js` navigation + FAQ accordion
  - `slider.js` testimonials slider + autoplay
  - `forms.js` appointment/contact validation

## Customize

- Brand colors: edit CSS variables at top of `assets/css/styles.css`.
- Clinic info: update footer/contact sections across pages or centralize later with templating.
- Photos: replace Unsplash URLs with your own optimized `.webp` assets in `assets/images/` if desired.
