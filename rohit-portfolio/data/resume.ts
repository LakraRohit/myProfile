// ─── Primitives ───────────────────────────────────────────────

export interface ContactInfo {
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  leetcodeUrl: string;
  profilePhotoUrl: string;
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
  date: string;
  bullets: string[];
  githubUrl: string; // TODO: Replace with actual value
  featured: boolean;
  techStack?: string[];
}

// ─── Achievements ─────────────────────────────────────────────

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  highlight: string;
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

// ─── Populated Data ───────────────────────────────────────────

export const resume: ResumeData = {
  name: 'Rohit Kumar Lakra',
  title: 'Full Stack Developer',
  location: 'Bengaluru, Karnataka',
  summary:
    'Full Stack Developer with experience building scalable web applications using React, Node.js, Spring Boot, and modern web technologies. Passionate about creating efficient, user-friendly solutions with a focus on performance and clean code.',
  contact: {
    email: 'rohit.rkl.kumar@gmail.com',
    phone: '+91 8340179682',
    linkedinUrl: 'https://www.linkedin.com/in/rohit-kumar-lakra-a34698225/',
    githubUrl: 'https://github.com/LakraRohit',
    leetcodeUrl: '',
    profilePhotoUrl: '/images/profile.png',
  },
  skillGroups: [
    {
      category: 'Programming Languages',
      skills: ['Java', 'Python'],
    },
    {
      category: 'Web Development',
      skills: [
        'HTML',
        'JavaScript',
        'Tailwind CSS',
        'React.js',
        'Redux',
        'Node.js',
        'Express.js',
        'Spring Boot',
      ],
    },
    {
      category: 'Databases',
      skills: ['DBMS', 'SQL', 'MongoDB', 'Firebase', 'MySQL'],
    },
    {
      category: 'Tools & Applications',
      skills: ['MS Excel', 'MS Office', 'Visual Studio', 'Git', 'GitHub', 'Postman'],
    },
    {
      category: 'Skills & Concepts',
      skills: ['OOPs', 'Data Structures', 'Algorithms', 'Dynamic Programming'],
    },
    {
      category: 'Additional Proficiencies',
      skills: [
        'Operating Systems',
        'System Design',
        'Generative AI',
        'LLMs',
        'Prompt Engineering',
      ],
    },
    {
      category: 'Non-Technical Skills',
      skills: [
        'Keen Analytical Acumen',
        'Compelling Orator',
        'Collaborative Cohesion',
        'Problem Solving',
      ],
    },
  ],
  experience: [
    {
      company: 'First Harvests',
      role: 'Co-Founder',
      location: 'Bokaro',
      startDate: 'Jan 2020',
      endDate: 'Dec 2020',
      bullets: [
        '30% decrease in user-reported issues and 25% improvement in app performance.',
        '20% increase in user engagement and 15% boost in conversion rates.',
        'Cross-functional team collaboration with designers, back-end developers, and QA specialists.',
      ],
      type: 'startup',
    },
    {
      company: 'SPY D TECHNOLOGY PVT LTD',
      role: 'Full Stack Developer Intern',
      location: '', // TODO: Replace with actual value
      startDate: 'July 2024',
      endDate: 'February 2025',
      bullets: [
        'Web development with React, Node.js, Express, Tailwind, and DaisyUI.',
        'Built RESTful APIs and implemented authentication.',
        'Database management with MongoDB.',
        'Strong proficiency in Java and DSA.',
      ],
      type: 'internship',
    },
  ],
  projects: [
    {
      name: 'Graph Query System-AI',
      date: 'March 2026',
      bullets: [
        'Developed an AI-powered system to convert natural language queries into structured graph queries for efficient data retrieval.',
        'Implemented NLP-based parsing to map user intent to nodes, relationships, and attributes within a graph structure.',
        'Built a React.js frontend with real-time query input and visualization, supported by a Node.js + Express backend.',
        'Enabled dynamic graph visualization and optimized query handling for complex relational data scenarios.',
      ],
      githubUrl: 'https://dodge-ai-graph-query-ai.vercel.app/',
      featured: true,
      techStack: ['React', 'Node.js', 'Neo4j', 'OpenAI API'],
    },
    {
      name: 'FinTrack Pro',
      date: 'April 2026',
      bullets: [
        'Built a role-based finance data processing system supporting Viewer, Analyst, and Admin access levels with secure API design.',
        'Developed RESTful APIs using Node.js, Express.js, and MongoDB, handling CRUD operations, filtering, pagination, and search.',
        'Implemented JWT authentication, role-based access control, and soft delete logic to ensure data security and integrity.',
        'Designed aggregation-based dashboard APIs for insights like total income, expenses, category-wise analytics, and monthly trends.',
      ],
      githubUrl: 'https://finance-backend-app.vercel.app/login',
      featured: false,
    },
    {
      name: 'Live Classroom Polling App',
      date: 'January 2026',
      bullets: [
        'Built a real-time classroom polling app with live questions, timed responses, and instant results (Socket.IO).',
        'Implemented role-based access, real-time chat, and participant control (kick-out feature).',
        'Added poll history, session management, and responsive UI using React, Tailwind, and MongoDB.',
      ],
      githubUrl: 'https://live-classroom-polling-app.vercel.app/',
      featured: false,
    },
    {
      name: 'Real-Time Chat Application',
      date: 'November 2025',
      bullets: [
        'Real-time chat app with messaging, media sharing, and live updates (Socket.IO).',
        'JWT auth, Cloudinary uploads and security (CORS, Helmet, rate limiting).',
        'Built with React, Tailwind, Redux, Node.js, Express, and MongoDB.',
      ],
      githubUrl: 'https://fullstack-realtime-chat-app-production.up.railway.app/login',
      featured: false,
    },
  ],
  achievements: [
    {
      title: '3rd Position',
      organization: 'TATA Institute of Project and Engineering — Jamshedpur',
      description:
        'Achieved 3rd position in the Institute of Project and Engineering during our Start-up venture.',
      highlight:
        'Had the honor of meeting Mr. T.V. Narendran, the Global CEO and Managing Director of TATA STEEL.',
    },
  ],
};
