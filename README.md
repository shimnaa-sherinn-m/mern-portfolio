# Shimna Sherin — Portfolio

A hand-built (no framework, no template) developer portfolio. Static
HTML/CSS/JS — zero build step, deploys anywhere in under a minute.

Name, email, phone, GitHub and LinkedIn are already filled in. The only
thing left to add is your résumé link (see below) and, optionally, real
repo links per project.

## Deploy on Vercel (recommended, matches your other projects)

**Option A — drag & drop**
1. Go to https://vercel.com/new
2. Drag this whole folder onto the page
3. Deploy — done. No framework preset needed, it's picked up as a static site.

**Option B — CLI**
```bash
npm i -g vercel
cd portfolio
vercel
```

**Option C — GitHub**
1. Push this folder to a new GitHub repo
2. Import the repo at vercel.com/new
3. Framework preset: "Other" — no build command needed

## Still worth doing before you deploy

### `index.html`
- Each project's **"Source (add your repo link)"** link — currently `href="#"`, point it at your GitHub repo for that project
- `.about-copy` second paragraph — marked `[PLACEHOLDER]`, swap in your real background (education, how you got into dev, what's next)
- If you'd rather not list your phone number publicly, just delete the `.contact-link` block containing `tel:+918547552423`

### `script.js`
- `const RESUME_URL = '';` → set this to your résumé PDF path (e.g. drop `resume.pdf`
  into this folder and set `RESUME_URL = 'resume.pdf'`), or a hosted link
  (Google Drive "anyone with the link", Notion, etc.). Until you set this,
  clicking "Get résumé" shows a reminder instead of a broken link.

## Structure

```
portfolio/
├── index.html      → all content & structure
├── styles.css       → design system (tokens at the top) + layout + components
├── script.js         → scroll reveals, accordion, scrollspy nav, magnetic buttons
└── README.md         → this file
```

## Design notes

- **Design system**: tokens (`--bg`, `--accent`, type scale) live at the top of
  `styles.css` under `:root` — change the palette or fonts from one place.
- **Signature element**: the left-hand "system rail" is a scrollspy nav styled
  like a live status line, tying together the fact every project is literally
  a *system* (inventory, booking, study, hiring).
- **Projects**: each one expands in place (click the row) to a case-study
  panel with a hand-built abstract "browser mockup" per project — no external
  screenshots needed, so nothing ever shows up broken.
- **Accessibility**: semantic landmarks, visible focus rings, `aria-expanded`
  on project toggles, `prefers-reduced-motion` respected throughout.
- **Performance**: zero dependencies, two font files, no JS framework —
  should load instantly on Vercel's CDN.

## Adding a real screenshot instead of a mockup (optional)

Each project has a `.mockup-*` block in `index.html`. To swap in a real
screenshot, replace that block's contents with:
```html
<img src="screenshots/inventory.png" alt="Sales & Inventory System dashboard">
```
and add your image to a new `screenshots/` folder.
