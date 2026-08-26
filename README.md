# Specialty Auto Detailing — Mobile Detailing (St. Petersburg)

A rebranded clone of the premium car-detailing site template. The design and
structure are unchanged; only the branding, content, colors and a few visual
details differ. All business content lives in the `CONFIG` object at the top of
`script.js`; colors are CSS custom properties in the `:root` themes in `styles.css`.

## What was set for this site
| Field | Value |
|---|---|
| Business name | Specialty Auto Detailing (short: Specialty) |
| City | St. Petersburg, FL |
| Service area | St. Petersburg · Gulfport · Pinellas Park · Seminole · Clearwater |
| Phone | (727) 232-4933 |
| Email | hello@specialtyautodetailing.com |
| Rating / reviews | 4.8★ · 83 reviews |
| Theme (color preset) | emerald |
| Heading / body font | Sora / Manrope |
| Button style | rounded (14px) |
| Hero showcase image | assets/gallery-3.jpg |
| Tagline | Premium mobile detailing in St. Petersburg |
| Hero headline | St. Petersburg's trusted name in mobile detailing. |
| Testimonials | 3 real review snippets (rewritten & trimmed) |
| Service / plan copy | variant 1 (wording differs from sibling sites) |
| Gallery order | rotated by 5 |
| <title> + meta description + theme-color | updated to Specialty Auto Detailing / St. Petersburg |

## Deploy (no build step)
- **GitHub Pages:** push to GitHub, then **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**. Live at `https://<user>.github.io/specialty-auto-detailing/`.
- **Netlify:** drag this folder onto <https://app.netlify.com/drop>, or `netlify deploy --prod --dir=.`.
- **Local:** open `index.html`, or run `python3 -m http.server`.
