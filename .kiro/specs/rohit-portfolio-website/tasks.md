# Tasks: Rohit Kumar Lakra — Portfolio Website

## Task List

- [x] 1 Project Setup & Configuration
  - [x] 1.1 Initialize Next.js 14 project with TypeScript and App Router (`npx create-next-app@latest`)
  - [x] 1.2 Install and configure Tailwind CSS with custom theme (colors, fonts, animations)
  - [x] 1.3 Install dependencies: `framer-motion`, `@react-three/fiber`, `@react-three/drei`, `three`, `@types/three`
  - [x] 1.4 Install dev/test dependencies: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `fast-check`, `jsdom`
  - [x] 1.5 Configure `tailwind.config.ts` with neon color palette (`#0a0a0f`, `#00f5ff`, `#ff00ff`, `#ffb300`), Orbitron and Inter font variables, and custom keyframe animations
  - [x] 1.6 Configure `next.config.ts` for static export and any required webpack settings for Three.js
  - [x] 1.7 Set up `tsconfig.json` with path aliases (`@/` → project root)
  - [x] 1.8 Create folder structure: `app/`, `components/sections/`, `components/ui/`, `components/three/`, `data/`, `hooks/`, `lib/`, `public/images/`
  - [x] 1.9 Configure `app/layout.tsx` with Orbitron and Inter fonts via `next/font/google`, global metadata, and dark background base style
  - [x] 1.10 Create `app/globals.css` with Tailwind directives and custom CSS animations (starfield, glow pulse, rotating gradient border)

- [x] 2 Data Layer
  - [x] 2.1 Define all TypeScript interfaces in `data/resume.ts`: `ContactInfo`, `SkillCategory`, `SkillGroup`, `ExperienceEntry`, `Project`, `Achievement`, `ResumeData`
  - [x] 2.2 Populate the `resume` constant with all content from Rohit's resume: name, title, location, summary, contact placeholders, all 7 skill groups, both experience entries, all 4 projects (with `featured: true` on Graph Query System-AI), and the TATA achievement
  - [x] 2.3 Mark every placeholder value with `// TODO: Replace with actual value` inline comment
  - [x] 2.4 Write unit tests for `data/resume.ts`: verify all required fields are present, non-null, and non-empty; verify all 7 skill categories are present; verify exactly 1 project has `featured: true`

- [x] 3 Shared Hooks and Utilities
  - [x] 3.1 Create `hooks/useReducedMotion.ts` wrapping Framer Motion's `useReducedMotion`
  - [x] 3.2 Create `hooks/useWebGL.ts` that detects WebGL support via canvas context check on mount
  - [x] 3.3 Create `hooks/useActiveSection.ts` using `IntersectionObserver` to return the ID of the section currently most visible in the viewport
  - [x] 3.4 Create `lib/animations.ts` with shared Framer Motion variants: `fadeSlideUp`, `staggerContainer`, `spotlightReveal`, and a `getReducedVariant` helper that returns static variants when reduced motion is preferred
  - [x] 3.5 Write unit tests for `useWebGL`: mock `document.createElement` to return a canvas with/without WebGL context and verify the hook returns the correct boolean
  - [x] 3.6 Write unit tests for `lib/animations.ts`: verify `fadeSlideUp` hidden state has `opacity: 0`, visible state has `opacity: 1`

- [x] 4 Three.js Components
  - [x] 4.1 Create `components/three/WebGLFallback.tsx`: renders a static dark image (`/images/webgl-fallback.jpg`) with a CSS star animation overlay as a drop-in replacement for any Three.js canvas
  - [x] 4.2 Create `components/three/BlackHoleScene.tsx` as a `"use client"` component: React Three Fiber `<Canvas>`, custom GLSL `ShaderMaterial` with gravitational lensing fragment shader (accretion disk, event horizon, lensed UV distortion), `useFrame` rotation animation, and `<Points>` star particle system
  - [x] 4.3 Create `components/three/SpaceStationScene.tsx` as a `"use client"` component: 3–4 `<Sphere>` planet meshes with emissive glow and slow orbit animation, `<Points>` star field with 2000 points, and a simple geometric space station mesh with slow rotation
  - [x] 4.4 Wrap both Three.js scene components with a React `ErrorBoundary` that renders `WebGLFallback` on any WebGL error
  - [x] 4.5 Add `next/dynamic` lazy loading for `BlackHoleScene` and `SpaceStationScene` with `ssr: false` and `WebGLFallback` as the loading state

- [x] 5 UI Components
  - [x] 5.1 Create `components/ui/SectionWrapper.tsx`: Framer Motion `motion.section` with `whileInView`, `viewport={{ once: true, margin: "-100px" }}`, accepts `animationVariant` prop, and disables animations when `useReducedMotion()` returns true
  - [x] 5.2 Create `components/ui/StarfieldBackground.tsx`: three absolutely-positioned `<div>` layers with CSS `radial-gradient` dot patterns, each animated at different speeds (20s, 35s, 50s) for parallax depth effect
  - [x] 5.3 Create `components/ui/SkillTag.tsx`: renders a `<motion.span>` with neon-glow ring border, category-based color (cyan/magenta/amber), stagger delay via `index` prop, and `whileInView` entrance animation
  - [x] 5.4 Create `components/ui/ProjectCard.tsx`: glassmorphism card (`backdrop-blur-sm bg-white/5 border border-cyan-500/20`) with project name, date, bullet list, and GitHub link; `whileHover={{ y: -8 }}` lift and cyan box-shadow glow
  - [x] 5.5 Create `components/ui/FeaturedCard.tsx`: extends `ProjectCard` with a larger layout, animated rotating conic-gradient border, and 3D perspective tilt on hover using `useMotionValue` + `useTransform` for `rotateX`/`rotateY` (±15 degrees)
  - [x] 5.6 Create `components/ui/RocketParticle.tsx`: fixed-position SVG rocket icon, `side` prop for left/right placement, `y` position driven by `useTransform(scrollProgress, [0.05, 1], [0, windowHeight * 0.8])`, opacity fade in/out at scroll boundaries
  - [x] 5.7 Create `components/ui/ContactForm.tsx` as a `"use client"` component: controlled form with `useState` for `FormState`, `FormErrors`, and `SubmitStatus`; client-side validation on submit (required fields + RFC 5322 email regex); inline error messages with `role="alert"`; success confirmation state; accessible `<label>` and `aria-describedby` associations
  - [x] 5.8 Create `components/ui/Navbar.tsx` as a `"use client"` component: fixed position, glassmorphism background, `useActiveSection` hook for active link highlighting, `aria-current="page"` on active link, hamburger button below 768px that toggles a full-screen overlay with all nav links and backdrop-blur
  - [x] 5.9 Write unit tests for `ContactForm`: (a) submitting with all fields empty shows 3 error messages; (b) submitting with invalid email shows email error; (c) submitting with all valid fields shows success message and hides errors
  - [x] 5.10 Write unit tests for `SkillTag`: renders skill name; applies correct neon-glow class; applies correct category color class
  - [x] 5.11 Write unit tests for `Navbar`: hamburger button toggles overlay visibility; active link has `aria-current="page"`

- [x] 6 Property-Based Tests
  - [x] 6.1 Write PBT for Property 1 (Parallax layers have distinct speeds): use `fast-check` to generate arbitrary scroll progress values in [0, 1]; assert `starLayer2Y(p) !== starLayer1Y(p)` and `|starLayer2Y(p)| >= |starLayer1Y(p)|` for all p. Tag: `Feature: rohit-portfolio-website, Property 1: Parallax layers have distinct speeds`
  - [x] 6.2 Write PBT for Property 2 (Rocket position monotonically non-decreasing): use `fast-check` to generate pairs (p1, p2) where 0.05 <= p1 < p2 <= 1; assert `rocketY(p2) >= rocketY(p1)`. Tag: `Feature: rohit-portfolio-website, Property 2: Rocket position is monotonically non-decreasing with scroll`
  - [x] 6.3 Write PBT for Property 3 (Every resume skill rendered with neon styling): iterate over all skills in `resume.skillGroups`; render `SkillsSection` with the resume data; assert each skill name appears in the DOM and its container has the neon-glow CSS class. Tag: `Feature: rohit-portfolio-website, Property 3: Every resume skill is rendered as a SkillTag with neon styling`
  - [x] 6.4 Write PBT for Property 4 (Skills rendered under correct category): for each `SkillGroup` in `resume.skillGroups`, render `SkillsSection`; assert each skill appears within the DOM subtree of its category heading. Tag: `Feature: rohit-portfolio-website, Property 4: Skills are rendered under their correct category`
  - [x] 6.5 Write PBT for Property 5 (Contact form validation for empty fields): use `fast-check` to generate non-empty subsets of `{name, email, message}`; for each subset, leave those fields empty and submit the form; assert exactly one error message per empty field is shown and success state is not shown. Tag: `Feature: rohit-portfolio-website, Property 5: Contact form validation shows errors for all empty required fields`
  - [x] 6.6 Write PBT for Property 6 (Resume data completeness): assert all required top-level fields of the `resume` object are non-null, non-undefined; all string fields are non-empty; all array fields (`skillGroups`, `experience`, `projects`, `achievements`) are non-empty. Tag: `Feature: rohit-portfolio-website, Property 6: Resume data completeness — all required fields are present`

- [x] 7 Section Components
  - [x] 7.1 Create `components/sections/HeroSection.tsx` as a `"use client"` component: full-viewport section (`h-screen`), lazy-loaded `BlackHoleScene` canvas as background, overlaid text (name, title, location) with Orbitron font and neon glow `text-shadow`, "Explore My Universe" CTA button with smooth scroll to `#about`, LinkedIn and GitHub placeholder links, `RocketParticle` components (left and right), hero opacity/scale driven by `scrollYProgress`
  - [x] 7.2 Create `components/sections/AboutSection.tsx`: `SectionWrapper` with `id="about"`, profile photo placeholder via `next/image`, professional summary text, email and phone placeholder contact links, `fadeSlideUp` entrance animation
  - [x] 7.3 Create `components/sections/StartupSection.tsx`: `SectionWrapper` with `id="startup"`, First Harvests company card with glowing startup badge motif, date range, role, location, all 3 bullet-point achievements, staggered card entrance animation
  - [x] 7.4 Create `components/sections/InternshipSection.tsx`: `SectionWrapper` with `id="internship"`, SPY D Technology card with company name, role, date range, all technologies listed as inline tags, staggered entrance animation consistent with `StartupSection`
  - [x] 7.5 Create `components/sections/SkillsSection.tsx`: `SectionWrapper` with `id="skills"`, renders all 7 `SkillGroup` categories as labeled sections, each containing `SkillTag` components with staggered wave animation (sequential reveal within each category)
  - [x] 7.6 Create `components/sections/FeaturedProjectSection.tsx`: `SectionWrapper` with `id="featured"`, `FeaturedCard` for Graph Query System-AI with all 4 bullet descriptions, tech stack tags, `GRAPH_QUERY_GITHUB_URL` placeholder link, 3D tilt on hover
  - [x] 7.7 Create `components/sections/RecentProjectsSection.tsx`: `SectionWrapper` with `id="projects"`, responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), `ProjectCard` for FinTrack Pro, Live Classroom Polling App, and Real-Time Chat Application, each with placeholder GitHub URL, staggered entrance animation
  - [x] 7.8 Create `components/sections/AchievementsSection.tsx`: `SectionWrapper` with `id="achievements"`, achievement card with trophy/award motif, amber neon glow, TATA Institute achievement text including T.V. Narendran mention, `spotlightReveal` entrance animation
  - [x] 7.9 Create `components/sections/ContactSection.tsx`: `SectionWrapper` with `id="contact"`, `ContactForm` component, email/phone placeholder direct links, LinkedIn/GitHub/LeetCode placeholder social links, space-themed decorative element (rotating planet SVG or CSS animation)

- [x] 8 Page Composition & Scroll Controller
  - [x] 8.1 Create `app/page.tsx`: compose all 9 section components in order (Hero → About → Startup → Internship → Skills → Featured Project → Recent Projects → Achievements → Contact), set up `useScroll` and `useTransform` for hero opacity/scale, parallax star layers, and rocket particle Y position, pass scroll motion values as props to relevant components
  - [x] 8.2 Add `StarfieldBackground` as a fixed background layer visible across all sections below the hero
  - [x] 8.3 Add `Navbar` with all 9 section nav items at the top of the page layout

- [x] 9 Accessibility & Polish
  - [x] 9.1 Audit all interactive elements for keyboard accessibility: all buttons and links reachable via Tab, focus rings visible with neon-accent color
  - [x] 9.2 Add `aria-label` to icon-only buttons (hamburger menu, social icon links), `aria-hidden="true"` to all decorative animated elements
  - [x] 9.3 Verify color contrast: all body text and heading text meets WCAG AA (4.5:1) against `#0a0a0f` background
  - [x] 9.4 Add `<meta name="viewport">` and Open Graph meta tags in `app/layout.tsx`
  - [x] 9.5 Test and fix layout at 320px, 768px, 1024px, and 1440px viewport widths

- [x] 10 Performance & Build
  - [x] 10.1 Verify initial JS bundle is ≤ 250 KB gzipped using `next build` output analysis
  - [x] 10.2 Add `loading="lazy"` and explicit `width`/`height` to all `next/image` usages below the fold to prevent CLS
  - [x] 10.3 Add a `public/images/webgl-fallback.jpg` static image (dark space background) for the WebGL fallback component
  - [x] 10.4 Run Lighthouse audit and verify LCP ≤ 4s and CLS ≤ 0.1; fix any issues found

- [x] 11 Documentation
  - [x] 11.1 Create `README.md` at project root documenting: prerequisites, `npm install` and `npm run dev` commands, how to replace all placeholder values in `data/resume.ts`, and how to run tests (`npm test`)
