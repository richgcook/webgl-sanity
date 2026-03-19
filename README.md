# WebGL Portfolio — Three.js + Sanity

A portfolio site with an interactive WebGL background (Three.js particle network), powered by Sanity CMS for all content.

## Features

- **Three.js WebGL scene** — animated particle network that reacts to mouse movement, with a floating wireframe torus knot
- **Sanity Studio** — embedded at `/studio` for managing all content
- **Sections** — Hero, Projects, About, Contact
- **Navigation** — sticky nav with active section detection and smooth scrolling
- **Responsive** — mobile-friendly with hamburger menu

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Sanity project

Go to [sanity.io/manage](https://www.sanity.io/manage) and create a new project.

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in your Sanity project ID and dataset:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 4. Add CORS origin for localhost

In your Sanity project settings → API → CORS origins, add:
- `http://localhost:3000`

### 5. Run the dev server

```bash
npm run dev
```

- Portfolio: [http://localhost:3000](http://localhost:3000)
- Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## Content Structure

### Site Settings
Global metadata, hero text, CTA labels.

### About
Your name, headline, bio, skills, avatar, and social links.

### Projects
Each project has: title, slug, description, image, tags, live URL, GitHub URL, and a featured flag.

## Tech Stack

- **Next.js 14** (App Router)
- **Three.js** — WebGL particle network + 3D scene
- **Sanity v3** — headless CMS with embedded Studio
- **Tailwind CSS** — utility-first styling
- **TypeScript**
