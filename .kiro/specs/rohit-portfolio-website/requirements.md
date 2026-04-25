# Requirements Document

## Introduction

A premium, interactive portfolio website for Rohit Kumar Lakra — a Full Stack Developer based in Bengaluru, Karnataka. The site presents his professional experience, projects, skills, and achievements through a futuristic sci-fi space theme combining a Space Station aesthetic with Cyberpunk vibes. The experience is built with React/Next.js, Tailwind CSS, Framer Motion, and Three.js (React Three Fiber) to deliver Apple-quality visual polish, immersive scroll-driven animations, and a "wow-factor" landing experience.

---

## Glossary

- **Portfolio_Site**: The complete interactive portfolio web application for Rohit Kumar Lakra.
- **Hero_Section**: The full-viewport landing section featuring the black hole, space station, and cyberpunk visual elements.
- **Three_Scene**: Any Three.js / React Three Fiber 3D canvas rendered within the Portfolio_Site.
- **Scroll_Controller**: The component responsible for tracking scroll position and driving parallax, zoom, and animation transitions.
- **Skills_Tag**: An individual pill/badge UI element representing a single skill.
- **Rocket_Particle**: An animated rocket graphic that travels downward as the user scrolls.
- **Contact_Form**: The form component in the Contact section for visitor messages.
- **Placeholder**: A clearly marked, easily replaceable string (e.g., `YOUR_GITHUB_URL`, `YOUR_EMAIL`) used where real values are not yet provided.
- **Viewport**: The visible browser window area at any given time.
- **LCP**: Largest Contentful Paint — a Core Web Vitals metric for perceived load speed.
- **CLS**: Cumulative Layout Shift — a Core Web Vitals metric for visual stability.

---

## Requirements

### Requirement 1: Hero Section — Black Hole & Cyberpunk Space Station

**User Story:** As a visitor, I want to land on a visually stunning hero section with a black hole, floating space elements, and cyberpunk aesthetics, so that I am immediately captivated and compelled to explore the portfolio.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a full-viewport Hero_Section as the first visible content on page load.
2. WHEN the Hero_Section loads, THE Three_Scene SHALL display an animated black hole with a gravitational lensing effect at the center of the viewport.
3. WHEN the Hero_Section loads, THE Three_Scene SHALL render floating planets, stars, and a space station mesh to establish the sci-fi environment.
4. THE Hero_Section SHALL display Rohit Kumar Lakra's name, title ("Full Stack Developer"), and location ("Bengaluru, Karnataka") as overlaid text with a cyberpunk-styled font and neon glow effect.
5. THE Hero_Section SHALL include a call-to-action button labeled "Explore My Universe" that smoothly scrolls the user to the About section when clicked.
6. WHEN the page loads, THE Hero_Section SHALL begin ambient particle animations (stars drifting, nebula glow pulsing) within 500ms of the DOM being interactive.
7. THE Hero_Section SHALL display a Placeholder for the LinkedIn profile URL, labeled `YOUR_LINKEDIN_URL`.
8. THE Hero_Section SHALL display a Placeholder for the GitHub profile URL, labeled `YOUR_GITHUB_URL`.

---

### Requirement 2: Scroll-Driven Animations & Parallax

**User Story:** As a visitor, I want the page to respond dynamically as I scroll, with zoom transitions, parallax depth, and rockets flying downward, so that navigation feels like traveling through space.

#### Acceptance Criteria

1. WHEN the user scrolls down from the Hero_Section, THE Scroll_Controller SHALL trigger a zoom-out transition that reveals the next section emerging from the black hole.
2. WHILE the user is scrolling, THE Scroll_Controller SHALL move background star layers at different speeds to create a multi-layer parallax depth effect.
3. WHEN the user scrolls past the Hero_Section boundary, THE Portfolio_Site SHALL animate at least two Rocket_Particle elements flying downward along the sides of the viewport.
4. WHILE Rocket_Particle elements are active, THE Portfolio_Site SHALL synchronize their vertical position with the current scroll offset so rockets appear to travel with the scroll momentum.
5. THE Scroll_Controller SHALL use Framer Motion's `useScroll` and `useTransform` hooks to drive all scroll-linked animations.
6. IF the user's device reports `prefers-reduced-motion: reduce`, THEN THE Scroll_Controller SHALL disable parallax and zoom transitions while preserving static layout and content.

---

### Requirement 3: About Section

**User Story:** As a visitor, I want to read a concise professional summary about Rohit, so that I can quickly understand his background and expertise.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render an About section containing Rohit Kumar Lakra's professional summary, location, and contact Placeholders.
2. THE About section SHALL display a Placeholder for the profile photo, labeled `YOUR_PROFILE_PHOTO_URL`.
3. THE About section SHALL display the email Placeholder `YOUR_EMAIL` and phone Placeholder `YOUR_PHONE` as styled contact links.
4. WHEN the About section enters the Viewport during scroll, THE Portfolio_Site SHALL animate the section content into view using a fade-and-slide entrance animation via Framer Motion.

---

### Requirement 4: Startup Experience — First Harvests

**User Story:** As a visitor, I want to learn about Rohit's co-founder experience at First Harvests, so that I can appreciate his entrepreneurial background.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a dedicated Startup section for First Harvests (Jan 2020 – Dec 2020, Co-Founder, Bokaro).
2. THE Startup section SHALL display all three bullet-point achievements from the resume:
   - 30% decrease in user-reported issues and 25% improvement in app performance.
   - 20% increase in user engagement and 15% boost in conversion rates.
   - Cross-functional team collaboration with designers, back-end developers, and QA specialists.
3. THE Startup section SHALL use a distinct visual treatment (e.g., a glowing startup badge or rocket-launch motif) to differentiate it from the Internship section.
4. WHEN the Startup section enters the Viewport, THE Portfolio_Site SHALL animate its content cards into view with a staggered entrance animation.

---

### Requirement 5: Internship Experience — SPY D TECHNOLOGY

**User Story:** As a visitor, I want to see Rohit's internship experience at SPY D Technology, so that I can evaluate his professional development as a Full Stack Developer.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a dedicated Internship section for SPY D TECHNOLOGY PVT LTD (July 2024 – February 2025, Full Stack Developer Intern).
2. THE Internship section SHALL list all technologies and responsibilities from the resume: React, Node.js, Express, Tailwind, DaisyUI, RESTful APIs, authentication, MongoDB, Java, and DSA.
3. THE Internship section SHALL display the company name, role title, and date range prominently.
4. WHEN the Internship section enters the Viewport, THE Portfolio_Site SHALL animate its content with a staggered entrance animation consistent with the Startup section style.

---

### Requirement 6: Skills Section

**User Story:** As a visitor, I want to see all of Rohit's skills displayed as visual tags, so that I can quickly scan his technical and non-technical capabilities.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a Skills section displaying every skill from the resume as an individual Skills_Tag.
2. THE Skills section SHALL organize Skills_Tags into the following categories: Programming Languages, Web Development, Databases, Tools & Applications, Skills & Concepts, Additional Proficiencies, and Non-Technical Skills.
3. EACH Skills_Tag SHALL display the skill name with a neon-glow border and a cyberpunk-styled color palette.
4. WHEN the Skills section enters the Viewport, THE Portfolio_Site SHALL animate Skills_Tags into view with a staggered wave animation, revealing tags sequentially within each category.
5. THE Skills section SHALL include all skills listed in the resume:
   - Programming Languages: Java, Python
   - Web Development: HTML, JavaScript, Tailwind CSS, React.js, Redux, Node.js, Express.js, Spring Boot
   - Databases: DBMS, SQL, MongoDB, Firebase, MySQL
   - Tools: MS Excel, MS Office, Visual Studio, Git, GitHub, Postman
   - Skills & Concepts: OOPs, Data Structures, Algorithms, Dynamic Programming
   - Additional: Operating Systems, System Design, Generative AI, LLMs, Prompt Engineering
   - Non-Technical: Keen Analytical Acumen, Compelling Orator, Collaborative Cohesion, Problem Solving

---

### Requirement 7: Featured Project — Graph Query System-AI

**User Story:** As a visitor, I want to see the AI Graph Query project highlighted as a featured work, so that I can understand Rohit's most innovative technical achievement.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a Featured Project section dedicated to the Graph Query System-AI (March 2026).
2. THE Featured Project section SHALL display all four bullet-point descriptions from the resume for this project.
3. THE Featured Project section SHALL include a Placeholder for the GitHub repository link, labeled `GRAPH_QUERY_GITHUB_URL`.
4. THE Featured Project section SHALL use an elevated visual treatment (e.g., larger card, animated border, 3D tilt effect on hover) to distinguish it from the Recent Projects section.
5. WHEN a user hovers over the Featured Project card on a pointer device, THE Portfolio_Site SHALL apply a 3D perspective tilt animation using Framer Motion.

---

### Requirement 8: Recent Projects Section

**User Story:** As a visitor, I want to browse Rohit's other recent projects in a visually engaging grid, so that I can assess the breadth of his development work.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a Recent Projects section displaying the following three projects: FinTrack Pro (April 2026), Live Classroom Polling App (January 2026), and Real-Time Chat Application (November 2025).
2. EACH project card SHALL display the project name, date, a summary of bullet-point descriptions from the resume, and a Placeholder for the GitHub link labeled `{PROJECT_NAME}_GITHUB_URL`.
3. THE Recent Projects section SHALL display project cards in a responsive grid: three columns on desktop (≥1024px), two columns on tablet (≥768px), and one column on mobile (<768px).
4. WHEN a user hovers over a project card on a pointer device, THE Portfolio_Site SHALL animate the card with a subtle lift and glow effect.
5. WHEN the Recent Projects section enters the Viewport, THE Portfolio_Site SHALL animate project cards into view with a staggered entrance animation.

---

### Requirement 9: Achievements Section

**User Story:** As a visitor, I want to see Rohit's notable achievements, so that I can recognize his accomplishments beyond technical work.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render an Achievements section displaying the TATA Institute of Project and Engineering achievement (3rd position).
2. THE Achievements section SHALL mention the honor of meeting Mr. T.V. Narendran, Global CEO and MD of TATA STEEL.
3. THE Achievements section SHALL use a trophy or award motif with a gold/amber neon glow consistent with the cyberpunk theme.
4. WHEN the Achievements section enters the Viewport, THE Portfolio_Site SHALL animate the achievement card into view with a spotlight-reveal entrance animation.

---

### Requirement 10: Contact Section

**User Story:** As a visitor, I want to reach out to Rohit through a contact form or direct links, so that I can initiate professional communication.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a Contact section containing a Contact_Form with fields for visitor name, email address, and message.
2. THE Contact_Form SHALL display a submit button labeled "Send Message".
3. WHEN a visitor submits the Contact_Form with all fields filled, THE Contact_Form SHALL display a success confirmation message within the form area.
4. IF a visitor submits the Contact_Form with one or more empty required fields, THEN THE Contact_Form SHALL display inline validation error messages identifying the empty fields without reloading the page.
5. THE Contact section SHALL display the email Placeholder `YOUR_EMAIL` and phone Placeholder `YOUR_PHONE` as direct contact links alongside the form.
6. THE Contact section SHALL display social link Placeholders: `YOUR_LINKEDIN_URL`, `YOUR_GITHUB_URL`, and `YOUR_LEETCODE_URL`.
7. THE Contact section SHALL include a space-themed visual element (e.g., a rotating planet or signal-beam animation) to maintain thematic consistency.

---

### Requirement 11: Navigation

**User Story:** As a visitor, I want a persistent navigation bar that lets me jump to any section, so that I can move through the portfolio without excessive scrolling.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL render a fixed navigation bar visible at all times during scrolling.
2. THE Navigation bar SHALL contain links to all nine sections: Hero, About, Startup, Internship, Skills, Featured Project, Recent Projects, Achievements, and Contact.
3. WHEN a navigation link is clicked, THE Portfolio_Site SHALL smoothly scroll to the corresponding section.
4. WHILE the user is scrolled within a section, THE Navigation bar SHALL highlight the corresponding navigation link as active.
5. THE Navigation bar SHALL use a semi-transparent glassmorphism background with a neon-accent border consistent with the cyberpunk theme.
6. WHEN the viewport width is less than 768px, THE Navigation bar SHALL collapse into a hamburger menu that expands into a full-screen overlay on activation.

---

### Requirement 12: Performance & Responsiveness

**User Story:** As a visitor on any device, I want the portfolio to load quickly and display correctly, so that I have a smooth experience regardless of my screen size or connection speed.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL achieve an LCP of 4 seconds or less on a simulated 4G connection (10 Mbps download).
2. THE Portfolio_Site SHALL achieve a CLS score of 0.1 or less as measured by Lighthouse.
3. THE Portfolio_Site SHALL render correctly and be fully usable at viewport widths of 320px, 768px, 1024px, and 1440px.
4. THE Portfolio_Site SHALL lazy-load Three_Scene canvases so that 3D assets do not block the initial page render.
5. WHERE a browser does not support WebGL, THE Portfolio_Site SHALL display a static fallback image in place of each Three_Scene canvas.
6. THE Portfolio_Site SHALL use code splitting so that the initial JavaScript bundle delivered to the browser does not exceed 250 KB (gzipped).

---

### Requirement 13: Theming & Visual Design System

**User Story:** As a visitor, I want a consistent visual language throughout the site, so that the experience feels cohesive and premium.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL apply a dark background color of `#000000` or `#0a0a0f` as the base for all sections.
2. THE Portfolio_Site SHALL use a neon accent palette: cyan (`#00f5ff`), magenta (`#ff00ff`), and amber (`#ffb300`) for highlights, borders, and glow effects.
3. THE Portfolio_Site SHALL use a monospace or sci-fi display font (e.g., Orbitron, Share Tech Mono) for headings and a readable sans-serif for body text.
4. THE Portfolio_Site SHALL apply consistent section transition animations so that moving between sections feels like traveling through space.
5. THE Portfolio_Site SHALL include a subtle animated star-field background visible across all sections below the Hero_Section.

---

### Requirement 14: Code Quality & Maintainability

**User Story:** As a developer maintaining this portfolio, I want clean, well-structured code with clearly marked placeholders, so that updating content is straightforward.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL store all resume content (text, dates, descriptions) in a single `data/resume.ts` (or `data/resume.js`) constants file, separate from component logic.
2. THE Portfolio_Site SHALL mark every Placeholder value in the data file with an inline comment `// TODO: Replace with actual value`.
3. THE Portfolio_Site SHALL use TypeScript (or PropTypes) for all component props to ensure type safety.
4. THE Portfolio_Site SHALL organize components into a folder structure with at minimum: `components/sections/`, `components/ui/`, `components/three/`, and `data/`.
5. THE Portfolio_Site SHALL include a `README.md` at the project root documenting how to run the project locally and how to replace Placeholder values.
