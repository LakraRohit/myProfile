# Rohit Kumar Lakra — Portfolio Website

A personal portfolio website with a sci-fi/cyberpunk space theme, built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Three.js. Features a black hole hero scene, parallax starfields, neon-glow UI, and smooth scroll animations.

---

## Prerequisites

- **Node.js** 18 or higher
- **npm** 9 or higher

---

## Getting Started

1. Clone or download the project:

   ```bash
   git clone <your-repo-url>
   cd rohit-portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The site will be available at [http://localhost:3000](http://localhost:3000).

---

## Build for Production

Generate a static export in the `out/` directory:

```bash
npm run build
```

To preview the static output locally, you can serve it with any static file server, for example:

```bash
npx serve out
```

---

## Replacing Placeholder Values

All resume content lives in a single file: **`data/resume.ts`**. Every placeholder is marked with a `// TODO: Replace with actual value` comment so they're easy to find.

Replace the following placeholders with your real information:

| Placeholder | Replace with |
|---|---|
| `YOUR_EMAIL` | Your actual email address |
| `YOUR_PHONE` | Your phone number |
| `YOUR_LINKEDIN_URL` | Your LinkedIn profile URL |
| `YOUR_GITHUB_URL` | Your GitHub profile URL |
| `YOUR_LEETCODE_URL` | Your LeetCode profile URL |
| `YOUR_PROFILE_PHOTO_URL` | URL or path to your profile photo |
| `GRAPH_QUERY_GITHUB_URL` | GitHub URL for the Graph Query System-AI project |
| `FINTRACK_PRO_GITHUB_URL` | GitHub URL for the FinTrack Pro project |
| `LIVE_CLASSROOM_POLLING_APP_GITHUB_URL` | GitHub URL for the Live Classroom Polling App |
| `REAL_TIME_CHAT_APPLICATION_GITHUB_URL` | GitHub URL for the Real-Time Chat Application |

You can search for all placeholders at once:

```bash
grep -n "TODO: Replace" data/resume.ts
```

---

## Running Tests

Run all tests once:

```bash
npm test
```

Run tests in watch mode (re-runs on file changes):

```bash
npm run test:watch
```

Test files are located in:

- `data/` — resume data unit tests
- `hooks/` — custom hook tests
- `lib/` — animation utility tests
- `components/ui/` — UI component tests
- `tests/pbt/` — property-based tests (fast-check)

---

## Project Structure

```
rohit-portfolio/
├── app/                        # Next.js App Router pages and layouts
├── components/
│   ├── sections/               # Page section components (Hero, About, Skills, etc.)
│   ├── ui/                     # Reusable UI components (Navbar, ProjectCard, etc.)
│   └── three/                  # Three.js / WebGL scene components
├── data/
│   └── resume.ts               # All resume content — single source of truth
├── hooks/                      # Custom React hooks
├── lib/                        # Shared utilities and Framer Motion animation variants
└── public/
    └── images/                 # Static images
```

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14+](https://nextjs.org/) with App Router | Framework and static export |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | Styling and neon color theme |
| [Framer Motion](https://www.framer.com/motion/) | Scroll animations and transitions |
| [Three.js](https://threejs.org/) / [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | 3D WebGL scenes |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) + [fast-check](https://fast-check.io/) | Unit and property-based testing |
