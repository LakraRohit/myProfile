# Design Document: Rohit Kumar Lakra — Portfolio Website

## Overview

This document describes the technical design for a premium, interactive portfolio website for Rohit Kumar Lakra. The site is a single-page application (SPA) built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Three.js via React Three Fiber. It delivers a futuristic sci-fi / cyberpunk experience with immersive scroll-driven animations, 3D WebGL scenes, and a cohesive neon design system.

The primary goals are:
- **Wow-factor first impression** — black hole hero with gravitational lensing shader
- **Smooth scroll storytelling** — scroll-driven parallax, zoom transitions, and rocket particles
- **Performance** — LCP ≤ 4s, CLS ≤ 0.1, initial JS bundle ≤ 250 KB gzipped
- **Maintainability** — all content in a single `data/resume.ts` constants file

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Next.js App Router                        │
│  app/                                                        │
│  ├── layout.tsx          (root layout, fonts, metadata)      │
│  └── page.tsx            (single page, section composition)  │
└─────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Section Components                         │
│  components/sections/                                        │
│  ├── HeroSection          (Three.js black hole + overlay)    │
│  ├── AboutSection         (profile, bio, contact links)      │
│  ├── StartupSection       (First Harvests experience)        │
│  ├── InternshipSection    (SPY D Technology experience)      │
│  ├── SkillsSection        (neon pill tags by category)       │
│  ├── FeaturedProjectSection (Graph Query AI, 3D tilt)        │
│  ├── RecentProjectsSection  (3-project grid)                 │
│  ├── AchievementsSection  (TATA award card)                  │
│  └── ContactSection       (form + social links)              │
└─────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│                    UI Components                              │
│  components/ui/                                               │
│  ├── Navbar               (glassmorphism, active highlight)   │
│  ├── SkillTag             (neon pill badge)                   │
│  ├── ProjectCard          (hover lift/glow)                   │
│  ├── FeaturedCard         (3D tilt, animated border)          │
│  ├── ContactForm          (client-side validation)            │
│  ├── SectionWrapper       (scroll-triggered fade-in)          │
│  ├── StarfieldBackground  (CSS/canvas animated stars)         │
│  └── RocketParticle       (scroll-synced rocket SVG)          │
└──────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│                  Three.js Components                          │
│  components/three/                                            │
│  ├── BlackHoleScene       (gravitational lensing shader)      │
│  ├── SpaceStationScene    (floating planets, stars, mesh)     │
│  └── WebGLFallback        (static image fallback)             │
└──────────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────────┐
│                    Data Layer                                 │
│  data/resume.ts           (single source of truth)           │
└──────────────────────────────────────────────────────────────┘
```

### Rendering Strategy

- **Static Site Generation (SSG)**: The entire portfolio is statically generated at build time (`next build`). No server-side data fetching is needed since all content comes from `data/resume.ts`.
- **Client Components**: Three.js canvases, Framer Motion animations, and the contact form are marked `"use client"` since they require browser APIs.
- **Server Components**: Section wrappers and static text content use React Server Components by default for smaller client bundles.

### Scroll Architecture

```
ScrollController (Framer Motion useScroll)
    │
    ├── scrollYProgress [0 → 1]
    │       │
    │       ├── useTransform → heroOpacity (1 → 0 at 20% scroll)
    │       ├── useTransform → heroScale (1 → 1.2 zoom-out)
    │       ├── useTransform → starLayer1Y (parallax slow)
    │       ├── useTransform → starLayer2Y (parallax fast)
    │       └── useTransform → rocketY (0 → viewport height)
    │
    └── Passed as motion values to child components
```

---

## Components and Interfaces

### Navbar

```typescript
interface NavItem {
  label: string;
  href: string;       // e.g. "#hero", "#about"
  sectionId: string;  // for Intersection Observer active detection
}

interface NavbarProps {
  items: NavItem[];
}
```

**Behavior:**
- Fixed position, `z-50`, glassmorphism background (`backdrop-blur-md bg-black/30 border-b border-cyan-500/20`)
- Uses `IntersectionObserver` to detect which section is in view and highlight the active nav link
- Below 768px: renders a hamburger button; on click, expands to a full-screen overlay with all nav links
- Smooth scroll on link click via `element.scrollIntoView({ behavior: 'smooth' })`

### SectionWrapper

```typescript
interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  animationVariant?: 'fadeSlideUp' | 'fadeIn' | 'spotlight';
}
```

**Behavior:**
- Uses Framer Motion `whileInView` with `viewport={{ once: true, margin: "-100px" }}`
- Applies the specified animation variant when the section enters the viewport
- Respects `prefers-reduced-motion` by checking the media query and disabling animations

### SkillTag

```typescript
interface SkillTagProps {
  name: string;
  category: SkillCategory;
  index: number; // for stagger delay
}
```

**Behavior:**
- Renders as a `<span>` with neon-glow border using Tailwind's `ring` utilities and `drop-shadow`
- Color varies by category: cyan for Programming, magenta for Web Dev, amber for Databases, etc.
- Stagger delay: `index * 0.05s` via Framer Motion `variants`

### ProjectCard

```typescript
interface ProjectCardProps {
  name: string;
  date: string;
  bullets: string[];
  githubUrl: string; // placeholder value
}
```

**Behavior:**
- Glassmorphism card with `backdrop-blur-sm bg-white/5 border border-cyan-500/20`
- On hover: `whileHover={{ y: -8, boxShadow: "0 0 30px rgba(0,245,255,0.3)" }}`

### FeaturedCard (3D Tilt)

```typescript
interface FeaturedCardProps extends ProjectCardProps {
  description: string;
  techStack: string[];
}
```

**Behavior:**
- Larger card with animated gradient border (CSS `@keyframes` rotating conic gradient)
- 3D tilt: tracks mouse position via `onMouseMove`, applies `rotateX` and `rotateY` transforms using Framer Motion `useMotionValue` + `useTransform`
- Tilt range: ±15 degrees

### ContactForm

```typescript
interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'success' | 'error';
```

**Behavior:**
- Controlled form with React `useState`
- Client-side validation: all fields required, email must match RFC 5322 pattern
- On submit: displays success message inline (no page reload)
- No backend integration — form submission is client-side only (displays confirmation)

### BlackHoleScene

```typescript
interface BlackHoleSceneProps {
  scrollProgress: MotionValue<number>;
}
```

**Behavior:**
- React Three Fiber `<Canvas>` with `camera={{ fov: 75, position: [0, 0, 5] }}`
- Custom GLSL shader for gravitational lensing (accretion disk distortion)
- Ambient particle system for stars drifting within the scene
- Responds to `scrollProgress` to scale/fade the black hole as user scrolls away

### RocketParticle

```typescript
interface RocketParticleProps {
  side: 'left' | 'right';
  scrollProgress: MotionValue<number>;
}
```

**Behavior:**
- SVG rocket icon positioned fixed on left/right edge of viewport
- `y` position driven by `useTransform(scrollProgress, [0.1, 1], [0, windowHeight])`
- Visible only when `scrollProgress > 0.05`

---

## Data Models

### `data/resume.ts` — Complete Type Definitions

```typescript
// ─── Primitives ───────────────────────────────────────────────

export interface ContactInfo {
  email: string;       // TODO: Replace with actual value
  phone: string;       // TODO: Replace with actual value
  linkedinUrl: string; // TODO: Replace with actual value
  githubUrl: string;   // TODO: Replace with actual value
  leetcodeUrl: string; // TODO: Replace with actual value
  profilePhotoUrl: string; // TODO: Replace with actual value
}

// ─── Skills ───────────────────────────────────────────────────

export type SkillCategory =
  | 'Programming Languages'
  | 'Web Development'
  | 'Databases'
  | 'Tools & Applications'
  | 'Skills & Concepts'
  | 'Additional Proficiencies'
  | 'Non-Technical Skills';

export interface SkillGroup {
  category: SkillCategory;
  skills: string[];
}

// ─── Experience ───────────────────────────────────────────────

export interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  type: 'startup' | 'internship';
}

// ─── Projects ─────────────────────────────────────────────────

export interface Project {
  name: string;
  date: string;          // e.g. "April 2026"
  bullets: string[];
  githubUrl: string;     // TODO: Replace with actual value
  featured: boolean;
  techStack?: string[];  // optional, for featured project display
}

// ─── Achievements ─────────────────────────────────────────────

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  highlight: string;     // e.g. "3rd Position"
}

// ─── Root Resume Object ───────────────────────────────────────

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  summary: string;
  contact: ContactInfo;
  skillGroups: SkillGroup[];
  experience: ExperienceEntry[];
  projects: Project[];
  achievements: Achievement[];
}
```

### Populated Data (excerpt)

```typescript
export const resume: ResumeData = {
  name: "Rohit Kumar Lakra",
  title: "Full Stack Developer",
  location: "Bengaluru, Karnataka",
  summary: "Full Stack Developer with experience building scalable web applications...",
  contact: {
    email: "YOUR_EMAIL",           // TODO: Replace with actual value
    phone: "YOUR_PHONE",           // TODO: Replace with actual value
    linkedinUrl: "YOUR_LINKEDIN_URL", // TODO: Replace with actual value
    githubUrl: "YOUR_GITHUB_URL",  // TODO: Replace with actual value
    leetcodeUrl: "YOUR_LEETCODE_URL", // TODO: Replace with actual value
    profilePhotoUrl: "YOUR_PROFILE_PHOTO_URL", // TODO: Replace with actual value
  },
  skillGroups: [
    { category: "Programming Languages", skills: ["Java", "Python"] },
    { category: "Web Development", skills: ["HTML", "JavaScript", "Tailwind CSS", "React.js", "Redux", "Node.js", "Express.js", "Spring Boot"] },
    { category: "Databases", skills: ["DBMS", "SQL", "MongoDB", "Firebase", "MySQL"] },
    { category: "Tools & Applications", skills: ["MS Excel", "MS Office", "Visual Studio", "Git", "GitHub", "Postman"] },
    { category: "Skills & Concepts", skills: ["OOPs", "Data Structures", "Algorithms", "Dynamic Programming"] },
    { category: "Additional Proficiencies", skills: ["Operating Systems", "System Design", "Generative AI", "LLMs", "Prompt Engineering"] },
    { category: "Non-Technical Skills", skills: ["Keen Analytical Acumen", "Compelling Orator", "Collaborative Cohesion", "Problem Solving"] },
  ],
  // ... experience, projects, achievements
};
```

---

## Three.js Scene Design

### Black Hole Scene (`components/three/BlackHoleScene.tsx`)

**Shader Approach:**
- Uses a custom `ShaderMaterial` with GLSL vertex + fragment shaders
- Fragment shader implements a simplified gravitational lensing effect:
  - UV coordinates are distorted radially around the center point
  - Accretion disk rendered as a glowing torus using distance-based color ramp (cyan → magenta → amber)
  - Event horizon: pure black circle at center
- Animated via `useFrame` hook — accretion disk rotates at ~0.3 rad/s

```glsl
// Fragment shader (simplified)
uniform float uTime;
uniform sampler2D uStarTexture;
varying vec2 vUv;

void main() {
  vec2 center = vec2(0.5, 0.5);
  vec2 delta = vUv - center;
  float dist = length(delta);
  
  // Gravitational lensing distortion
  float lensStrength = 0.15 / (dist + 0.01);
  vec2 lensedUv = vUv + normalize(delta) * lensStrength * 0.05;
  
  // Accretion disk glow
  float diskRadius = 0.18;
  float diskWidth = 0.06;
  float diskMask = smoothstep(diskRadius - diskWidth, diskRadius, dist) 
                 * (1.0 - smoothstep(diskRadius, diskRadius + diskWidth, dist));
  
  // Color: cyan inner → magenta outer
  vec3 diskColor = mix(vec3(0.0, 0.96, 1.0), vec3(1.0, 0.0, 1.0), dist / diskRadius);
  
  // Event horizon
  float horizon = 1.0 - smoothstep(0.08, 0.10, dist);
  
  vec4 starColor = texture2D(uStarTexture, lensedUv);
  vec3 finalColor = starColor.rgb + diskColor * diskMask * 2.0;
  finalColor = mix(finalColor, vec3(0.0), horizon);
  
  gl_FragColor = vec4(finalColor, 1.0);
}
```

### Space Station / Floating Elements

- **Planets**: 3–4 `<Sphere>` meshes with `MeshStandardMaterial`, emissive glow, slow orbit animation via `useFrame`
- **Stars**: `<Points>` geometry with 2000 random positions, `PointsMaterial` with small size and cyan tint
- **Space Station**: Simple geometric mesh (box + cylinders) or loaded GLTF model if available; slow rotation

### Starfield Background (CSS-based, non-WebGL)

For sections below the hero, a CSS-animated starfield is used instead of WebGL to avoid performance overhead:
- Three `<div>` layers with `background-image: radial-gradient(...)` dots
- Each layer animated with different `animation-duration` values (20s, 35s, 50s) for parallax depth
- Implemented in `components/ui/StarfieldBackground.tsx`

### WebGL Fallback

```typescript
// components/three/WebGLFallback.tsx
function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}
```

Each Three.js canvas is wrapped:
```tsx
<Suspense fallback={<WebGLFallback />}>
  {isWebGLSupported && <BlackHoleScene />}
  {!isWebGLSupported && <WebGLFallback />}
</Suspense>
```

---

## Scroll Animation Architecture

### Framer Motion Integration

```typescript
// In page.tsx or a dedicated ScrollController component
const { scrollYProgress } = useScroll();

// Hero fade-out
const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.15]);

// Parallax star layers
const starLayer1Y = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);
const starLayer2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

// Rocket particles
const rocketY = useTransform(scrollYProgress, [0.05, 1], [0, windowHeight * 0.8]);
const rocketOpacity = useTransform(scrollYProgress, [0.05, 0.1, 0.9, 1], [0, 1, 1, 0]);
```

### Section Entrance Animations

All sections use Framer Motion `whileInView` with `viewport={{ once: true }}`:

```typescript
// Shared animation variants
export const fadeSlideUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' }
  })
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
};

export const spotlightReveal = {
  hidden: { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
  visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8 } }
};
```

### Reduced Motion

```typescript
// hooks/useReducedMotion.ts
import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

export function useReducedMotion() {
  return useFramerReducedMotion(); // returns true if prefers-reduced-motion: reduce
}
```

When `prefersReducedMotion` is `true`:
- All `whileInView` animations are replaced with `{ opacity: 1, y: 0 }` (no transition)
- Scroll-driven parallax transforms are disabled (values set to static)
- Three.js animations still run but at reduced speed

---

## Responsive Layout Strategy

### Breakpoints (Tailwind defaults)

| Breakpoint | Width    | Layout Changes |
|------------|----------|----------------|
| `sm`       | 640px    | Minor spacing adjustments |
| `md`       | 768px    | Navbar hamburger → full nav; 2-col project grid |
| `lg`       | 1024px   | 3-col project grid; side-by-side about layout |
| `xl`       | 1280px   | Max content width capped at 1280px |

### Section-Specific Responsive Behavior

- **Hero**: Full viewport height on all sizes; text scales with `clamp()` via Tailwind `text-4xl md:text-6xl lg:text-8xl`
- **Skills**: Flex-wrap grid, tags reflow naturally
- **Projects**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- **About**: `flex-col md:flex-row` for photo + bio layout
- **Contact**: `flex-col lg:flex-row` for form + links layout

### Mobile Navbar Overlay

```
Mobile (<768px):
┌─────────────────────┐
│ [Logo]    [☰ Menu]  │  ← Fixed navbar
└─────────────────────┘

On hamburger click:
┌─────────────────────┐
│ [✕ Close]           │
│                     │
│   Hero              │
│   About             │
│   Startup           │
│   Internship        │
│   Skills            │
│   Featured Project  │
│   Recent Projects   │
│   Achievements      │
│   Contact           │
│                     │
└─────────────────────┘
Full-screen overlay with backdrop-blur
```

---

## Performance Strategy

### Code Splitting

Next.js App Router automatically code-splits by route. Additional manual splitting:

```typescript
// Lazy-load all Three.js components
const BlackHoleScene = dynamic(() => import('@/components/three/BlackHoleScene'), {
  ssr: false,
  loading: () => <WebGLFallback />,
});

const SpaceStationScene = dynamic(() => import('@/components/three/SpaceStationScene'), {
  ssr: false,
  loading: () => <div className="h-full bg-black/50" />,
});
```

### Bundle Size Targets

| Chunk | Target (gzipped) |
|-------|-----------------|
| Initial JS (above-fold) | ≤ 250 KB |
| Three.js chunk (lazy) | ~150 KB |
| Framer Motion chunk | ~30 KB |
| Total page weight | ≤ 600 KB |

### Image Optimization

- All images use `next/image` with `priority` on the hero section
- Profile photo: `width={400} height={400}` with `sizes="(max-width: 768px) 100vw, 400px"`
- WebP format preferred; fallback to JPEG

### Font Loading

```typescript
// app/layout.tsx
import { Orbitron, Inter } from 'next/font/google';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});
```

### CLS Prevention

- All Three.js canvases have explicit `width` and `height` set to prevent layout shift
- Images use `next/image` with explicit dimensions
- Fonts use `display: swap` with fallback metrics via `next/font`

---

## Folder / File Structure

```
rohit-portfolio/
├── app/
│   ├── layout.tsx              # Root layout: fonts, metadata, global styles
│   ├── page.tsx                # Main page: section composition
│   └── globals.css             # Tailwind base + custom CSS animations
│
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── StartupSection.tsx
│   │   ├── InternshipSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── FeaturedProjectSection.tsx
│   │   ├── RecentProjectsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   └── ContactSection.tsx
│   │
│   ├── ui/
│   │   ├── Navbar.tsx
│   │   ├── SkillTag.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── FeaturedCard.tsx
│   │   ├── ContactForm.tsx
│   │   ├── SectionWrapper.tsx
│   │   ├── StarfieldBackground.tsx
│   │   └── RocketParticle.tsx
│   │
│   └── three/
│       ├── BlackHoleScene.tsx
│       ├── SpaceStationScene.tsx
│       └── WebGLFallback.tsx
│
├── data/
│   └── resume.ts               # Single source of truth for all content
│
├── hooks/
│   ├── useReducedMotion.ts
│   ├── useWebGL.ts             # WebGL support detection
│   └── useActiveSection.ts     # IntersectionObserver for nav highlighting
│
├── lib/
│   └── animations.ts           # Shared Framer Motion variants
│
├── public/
│   ├── images/
│   │   └── webgl-fallback.jpg  # Static fallback for Three.js canvases
│   └── favicon.ico
│
├── tailwind.config.ts          # Extended theme: colors, fonts, animations
├── tsconfig.json
├── next.config.ts
├── package.json
└── README.md
```

---

## Error Handling

### WebGL Unavailability

- `useWebGL` hook detects support on mount (client-side only)
- If WebGL is unavailable, `BlackHoleScene` and `SpaceStationScene` are replaced with `WebGLFallback` — a static dark image with a CSS star animation overlay
- The rest of the page renders normally; no functionality is lost

### Contact Form

- Client-side validation runs on submit (not on blur, to avoid premature errors)
- Error messages are displayed inline below each field using `role="alert"` for accessibility
- Since there is no backend, the form shows a success state after validation passes (simulated submission)
- If a future backend is added, the form is structured to accept an `onSubmit` async handler prop

### Three.js Errors

- Each `<Canvas>` is wrapped in a React `ErrorBoundary` that catches WebGL context loss or shader compilation errors
- On error, the `WebGLFallback` component is rendered

### Reduced Motion / Accessibility

- All animated elements have `aria-hidden="true"` where they are purely decorative
- Navigation links have `aria-current="page"` when active
- Contact form fields have associated `<label>` elements and `aria-describedby` for error messages
- Color contrast: all text meets WCAG AA (4.5:1 for normal text, 3:1 for large text) against the dark background

---

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

Focus areas:
- `ContactForm`: validation logic — empty fields, invalid email format, success state
- `data/resume.ts`: all required fields are present and non-empty (except placeholders)
- `useWebGL` hook: returns correct boolean based on mocked canvas API
- `useActiveSection` hook: correct section ID returned based on mocked IntersectionObserver
- `SkillTag`: renders correct category color class
- `Navbar`: hamburger toggle opens/closes overlay; active link is highlighted

### Integration Tests (Playwright or Cypress)

Focus areas:
- Navigation: clicking each nav link scrolls to the correct section
- Contact form: submitting with valid data shows success message; submitting with empty fields shows errors
- Responsive layout: viewport resize tests at 320px, 768px, 1024px, 1440px
- WebGL fallback: mock WebGL unavailability and verify fallback renders

### Performance Tests (Lighthouse CI)

- LCP ≤ 4s on simulated 4G
- CLS ≤ 0.1
- Initial JS bundle ≤ 250 KB gzipped (verified via `next build` output)

### Accessibility Tests

- `axe-core` integration in Vitest for automated a11y checks on each section component
- Manual keyboard navigation test: all interactive elements reachable via Tab

### Property-Based Testing Assessment

This feature is primarily a UI portfolio website with:
- Static content rendering from a data file
- CSS/Framer Motion animations
- A client-side contact form with simple validation
- Three.js visual scenes

The core logic is UI rendering, visual animations, and simple form validation — not algorithmic transformations, parsers, or data processing pipelines. However, the contact form validation logic (email format checking, required field validation) and the data model integrity (all resume fields present) are suitable for property-based testing.


---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

The following properties were derived from the acceptance criteria. Most of the portfolio's requirements are UI rendering and visual animation checks (EXAMPLE or SMOKE tests). The properties below represent the subset of requirements that are universal across inputs and suitable for property-based testing.

**PBT Library**: [fast-check](https://github.com/dubzzz/fast-check) (TypeScript-native, works with Vitest)

---

### Property 1: Parallax Layers Have Distinct Speeds

*For any* scroll progress value in the range [0, 1], the background star layer 2 Y-transform value should differ from star layer 1 Y-transform value, with layer 2 always moving a greater distance (faster parallax).

**Validates: Requirements 2.2**

---

### Property 2: Rocket Position Is Monotonically Non-Decreasing With Scroll

*For any* two scroll progress values p1 and p2 where p1 < p2 (and both are in the active rocket range [0.05, 1]), the computed rocket Y position at p2 should be greater than or equal to the rocket Y position at p1. The rocket never moves upward as the user scrolls down.

**Validates: Requirements 2.4**

---

### Property 3: Every Resume Skill Is Rendered as a SkillTag With Neon Styling

*For any* skill string present in any `skillGroup.skills` array in the `resume` data object, the rendered `SkillsSection` should contain a `SkillTag` element displaying that skill name AND having the neon-glow CSS class applied. No skill from the data should be absent from the rendered output.

**Validates: Requirements 6.1, 6.3, 6.5**

---

### Property 4: Skills Are Rendered Under Their Correct Category

*For any* `SkillGroup` in `resume.skillGroups`, every skill in that group's `skills` array should appear in the rendered output under the heading that matches `skillGroup.category`. No skill should appear under a different category's heading.

**Validates: Requirements 6.2**

---

### Property 5: Contact Form Validation Shows Errors for All Empty Required Fields

*For any* non-empty subset of the required form fields `{name, email, message}` that is left empty when the form is submitted, the `ContactForm` should display exactly one inline validation error message for each empty field, and the success state should not be shown.

**Validates: Requirements 10.4**

---

### Property 6: Resume Data Completeness — All Required Fields Are Present

*For any* field defined as required in the `ResumeData` interface (name, title, location, contact, skillGroups, experience, projects, achievements), the exported `resume` constant in `data/resume.ts` should have a non-undefined, non-null value for that field. Arrays should be non-empty. String fields should be non-empty strings.

**Validates: Requirements 14.1**

