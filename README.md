# MY_Portfolio

Personal portfolio website built with React, Vite, and Express.

## Project overview

- React frontend with pages for Home, Resume, Contact, Certifications, and Projects.
- Single Express server in `server.js` serves the app and the resume upload API.
- Admin resume upload page at `/admin/resume`.
- Resume file storage and metadata are handled in `uploads/`.

## Main features

- Home page with profile, highlights, skills, experience, and education.
- Resume page that can show a downloaded resume or fallback image.
- Contact page data from `src/data/contact.json`.
- Projects and certifications loaded from JSON in `src/data/`.
- Admin resume upload and delete via protected API using `ADMIN_API_KEY`.

## Routes

- `/` → Home
- `/resume` → Resume page
- `/contact` → Contact page
- `/certifications` → Certifications page
- `/projects` → Projects page
- `/admin/resume` → Resume upload admin page
- `/api/health` → Health check
- `/api/resume/info` → Resume metadata
- `/api/resume/file` → Download resume file
- `/api/resume/upload` → Upload resume (admin only)
- `/api/resume` (DELETE) → Delete resume (admin only)

## Local setup

1. Project root par terminal open karo.
2. Dependencies install karo:

```powershell
npm install
```

3. `.env` banayein:

```powershell
copy .env.example .env
```

Agar `.env.example` nahi hai, to manually `.env` file banake add karo:

```env
ADMIN_API_KEY=your-secret-key
PORT=3000
```

4. Development server chalayein:

```powershell
npm run dev
```

5. Browser me open karo:

```text
http://localhost:3000
```

> Agar `ADMIN_API_KEY` missing ho to admin resume upload page work nahi karega.

## Build and production

1. Build banayein:

```powershell
npm run build
```

2. Production server start karein:

```powershell
npm run start
```

3. Open karo:

```text
http://localhost:3000
```

> `npm run start` production mode me `dist/` folder serve karta hai, isliye build pehle hona jaruri hai.

## Deploying live

### Recommended: Node hosting (Render / Railway / Vercel with server support)

Because this project uses an Express server, deploy to a host that supports Node.js.

- Push the full repo to GitHub.
- Set environment variables on the host:
  - `ADMIN_API_KEY`
  - `PORT` (optional)
- Run build and start commands on the host.

### If you want only the static frontend

If you do not need admin resume upload or API endpoints, you can deploy only the static `dist/` site.

- Run `npm run build`
- Deploy the `dist/` folder to GitHub Pages or any static host.
- Note: In that case the resume API and `/admin/resume` will not work.

## Editing content

| Content | File |
|---|---|
| Contact details | `src/data/contact.json` |
| Certifications | `src/data/certifications.json` |
| Projects | `src/data/projects.json` |
| Home profile text | `src/pages/HomePage.jsx` |
| Navigation and layout | `src/components/Layout.jsx` |

## Important folders/files

- `src/` — React application source
- `server.js` — Express server + Vite middleware in development
- `server/resume.js` — Resume upload/download API
- `uploads/` — Uploaded resume files and `resume-meta.json`
- `public/` — Static assets and fallback resume image
- `package.json` — Scripts and dependencies

## Notes

- `npm run dev` runs the app in development mode.
- `npm run build` creates production assets in `dist/`.
- `npm run start` runs the server in production mode.
- For live deployment with admin resume upload, choose a platform that supports Node.js.
