# Vidushi Bhardwaj: Portfolio

React + Vite + Framer Motion. Deploys to GitHub Pages.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
npm run build      # outputs dist/
```

## Edit content
Everything (profile, experience, projects, education, skills, credentials and links) is in `src/data.js`.
Colours are CSS variables at the top of `src/styles.css`.

## Add your files
- `public/images/updated.jpeg`: your photo
- `public/resume.pdf`: your resume (the current resume is included here)

## Contact form
1. Create a free form at https://formspree.io and copy its ID.
2. Locally: copy `.env.example` to `.env`, set `VITE_FORMSPREE_ID`.  
3. On GitHub: repo Settings → Secrets and variables → Actions → New secret
   named `VITE_FORMSPREE_ID`.

## Deploy
1. Push to the `main` branch.
2. Repo Settings → Pages → Source: **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.

If you rename the repo, update `base` in `vite.config.js` to `'/<new-name>/'`.
