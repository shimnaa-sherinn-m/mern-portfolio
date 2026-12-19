# Shimna Sherin — Developer Portfolio

A modern, responsive developer portfolio built with semantic HTML5, modular CSS3 (dark/light theme system), and vanilla ES6+ JavaScript. Zero build dependencies — deploys directly on Vercel while preserving the existing repository and static deployment setup.

## Structure

```text
portfolio/
├── index.html   # Semantic sections, SEO/OG metadata, project cards, resume & contact
├── styles.css   # Dark/light design tokens, responsive layouts, animations, print CSS
├── script.js    # Theme toggle, scrollspy, project filters, modals, form validation
└── README.md    # Documentation and configuration notes
```

## Updating Pending Items Before Deploying

1. **PDF Resume (`script.js`)**
   - Drop your PDF resume (for example, `Shimna_Sherin_Resume.pdf`) into the root folder.
   - Set `const RESUME_PDF_URL = 'Shimna_Sherin_Resume.pdf';` at the top of `script.js`.
   - Until a PDF file is linked, clicking **Download Resume** opens the built-in printable Resume modal (`Print / Save as PDF`).

2. **Repository Links Pending Confirmation (`index.html` & `script.js`)**
   - **TJ Job Hub**: Live Demo (`https://tj-job-hub.vercel.app/`) is preserved; add its specific GitHub repository URL if public.
   - **Personal Developer Portfolio**: Live Demo (`https://shimna-sherin-portfolio-wwuo.vercel.app`) is preserved; confirm if a separate GitHub repository URL should be linked.
   - **Internship Projects (Thinq Technologies)**: Shiora – E-commerce Platform, Golden Aura – Business Management System, Northern Agencies – ERP/CRM, and Therapiea are presented as ongoing internship/team contributions without Live Demo links.

## Local Preview

Open `index.html` with VS Code Live Server (port `5501`) or run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deployment

Connected to Vercel as a static site (`Other` preset — no build step required). Push approved changes to `main` to update `https://portfolio-shimna.vercel.app/`.
