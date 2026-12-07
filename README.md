# A1 ENTERPRISE — Website Starter Template

React + Vite + Tailwind CSS v4 + Lucide icons.

## Run

```bash
npm install      # first time only
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where to edit

| What | File |
| --- | --- |
| **All text, links, images, icons** | `src/data/siteContent.js` |
| Brand colours & fonts | `src/index.css` (`@theme` block) |
| Section order | `src/App.jsx` |
| Section layouts | `src/components/sections/*.jsx` |
| Shared building blocks | `src/components/ui/*.jsx` |
| Page title / meta / favicon | `index.html` |

### Add your logo
1. Copy the file to `public/images/logo.png` (or `.svg`).
2. In `siteContent.js` set `company.logo: "/images/logo.png"`.
3. Optional: a white version for dark areas → `company.logoOnDark`.

### Replace an image placeholder
Put the image in `public/images/` and set the matching `image` field in
`siteContent.js`, e.g. `hero.image: "/images/hero.jpg"`. An empty string
(`""`) keeps the placeholder box.

### Contact form
The form currently only shows a confirmation message. Connect it in
`src/components/sections/Contact.jsx` → `handleSubmit` (e.g. Formspree,
EmailJS or your own API).

## Structure

```
src/
├─ data/siteContent.js        ← placeholder content (edit this)
├─ components/
│  ├─ ui/                     ← Container, Button, SectionHeading, Reveal,
│  │                            ImagePlaceholder, LogoPlaceholder, ProductCard, BackToTop
│  └─ sections/               ← Header, Hero, About, Products, Applications,
│                               WhyChooseUs, Manufacturing, QualityAssurance,
│                               Gallery, Contact, Footer
├─ App.jsx
├─ main.jsx
└─ index.css                  ← Tailwind + theme colours
```
