# Devadharshini S. — Portfolio

A responsive, warm editorial portfolio for Devadharshini S. Its sand, ink and chartreuse theme takes visual cues from the HeyNesh reference while preserving Devadharshini's own content, layout and original project art. The motion-led experience pairs oversized typography with a pinned, scroll-driven horizontal showcase, a drawn SVG journey path and an accessible contact form.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB Community Server or a MongoDB Atlas connection string (for contact submissions)

## Local development

From the project directory, install the frontend and API dependencies:

```powershell
npm install
npm --prefix server install
Copy-Item .env.example server/.env
```

Set `MONGODB_URI` in `server/.env` to your local or Atlas database. Start MongoDB, then run each process in a separate terminal:

```powershell
npm run server
```

```powershell
npm run dev
```

Open the Vite URL printed in the frontend terminal (normally `http://localhost:5173`). Vite forwards `/api` requests to the API on port `4000`.

The site can be viewed without a database, but contact submissions return an explicit service-unavailable message until `MONGODB_URI` is configured and MongoDB is reachable.

## Production build

```powershell
npm run build
npm run preview
```

Deploy the generated `dist/` folder to a static host and deploy `server/` as a Node.js service. Set `MONGODB_URI`, `PORT`, and `CLIENT_ORIGIN` in the API host environment. Set `VITE_API_URL` to the public API origin when building the frontend, or route `/api` from the frontend host to the API. Do not commit environment files or database credentials.

## Publish to GitHub

Install [GitHub CLI](https://cli.github.com/), then sign in once:

```powershell
gh auth login
```

From the project directory, create a private GitHub repository and push the project:

```powershell
npm run publish:github -- devadharshini-portfolio
```

Add `--public` to create a public repository instead. You can also use an owner-qualified name such as `your-username/devadharshini-portfolio`. The script asks for confirmation before staging or committing files, initializes a `main` branch when needed, and will not overwrite an existing `origin` remote. Review `.gitignore` before confirming so local secrets and generated files are excluded.

The API provides:

- `GET /api/health` — reports API/database readiness.
- `POST /api/contact` — validates and stores a contact message in MongoDB.

Contact submissions are limited to five per IP per 15 minutes. The API validates payloads, limits request size, uses Helmet security headers, and restricts browser requests to `CLIENT_ORIGIN`.

## Personal information notes

The portfolio now includes the supplied resume details, contact links, education, internships, project descriptions, certifications and interests, plus the supplied professional portrait. Dates, scores and links are shown as provided; the downloadable resume and portrait are stored under `public/`.

## Motion and accessibility

GSAP ScrollTrigger links the hero typography, background parallax, pinned desktop project panels, highlight rail and SVG journey path to scroll progress. Lenis is the single smooth wheel-scrolling engine and is synchronized to GSAP's ticker. At narrow widths the projects become a natural vertical stack and the highlight rail is touch-scrollable. The fixed desktop side navigation collapses to a touch-friendly mobile menu. `prefers-reduced-motion` removes pinning and scroll transforms while keeping all project content reachable; the FAQ uses a CSS height transition and supports keyboard focus.
