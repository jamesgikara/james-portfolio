# Gikara James Ng'ang'a: Portfolio

A single-page portfolio built with React and Vite.

## Run it

Requires Node 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Edit your content

All the text lives in **`src/data.js`**: profile, about, skills, projects, experience, education and awards.

- **Project links:** each project has `link: null`. Replace it with a repo or demo URL (for example `"https://github.com/jamesgikara/repo-name"`) and a "View code" button appears.
- **Project images:** add `image: someImport` to a project (see the gym project) to show a screenshot instead of the icon.
- **CV:** replace `public/Gikara-James-Nganga-CV.pdf` (keep the file name, or update `PROFILE.cv`).
- **Profile photo:** the avatar is your initials. To use a photo, replace the `.avatar` block in `src/components/Hero.jsx` with an `<img>`.
- **Colours:** CSS variables at the top of `src/index.css`.

## Deploy

`npm run build`, then upload the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).
