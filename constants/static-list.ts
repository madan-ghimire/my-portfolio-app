import type { ElementType } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiSass,
  SiStorybook,
  SiReactrouter,
  SiRedux,
  SiReactquery,
  SiNodedotjs,
  SiExpress,
  SiSwagger,
  SiRedis,
  SiSocketdotio,
  SiPostgresql,
  SiMongodb,
  SiSupabase,
  SiPrisma,
  SiMongoose,
  SiLinux,
  SiDocker,
  SiGithubactions,
  SiNetlify,
  SiJsonwebtokens,
  SiMui,
  SiAntdesign,
  SiRadixui,
  SiStyledcomponents,
  SiGit,
  SiGithub,
  SiVite,
  SiWebpack,
  SiEslint,
  SiFigma,
  SiElasticsearch,
  SiCloudinary,
} from "react-icons/si";
import {
  Server,
  Database,
  HardDrive,
  ShieldCheck,
  ShieldAlert,
  Shield,
  Route,
  Sparkles,
  Layers,
  Zap,
  Webhook,
  Workflow,
  Container,
  KeyRound,
  LockKeyhole,
  Fingerprint,
  Blocks,
  Boxes,
  Network,
  Bot,
  Rocket,
  Eraser,
  Filter,
  Users,
  FlaskConical,
  Component as ComponentIcon,
  Drama,
  PawPrint,
  BarChart3,
  Mail,
  Building2,
  Plane,
  Landmark,
  CreditCard,
  HeartHandshake,
  FileText,
  MessageCircle,
  GraduationCap,
} from "lucide-react";

/* ---------- Tech catalogue (one place to edit icons/colors) ---------- */

export type Tech = { name: string; icon: ElementType; color: string };
const CC = "currentColor"; // brands that are black/white: follows light/dark theme

const defineTech = <T extends Record<string, Tech>>(t: T) => t;

export const tech = defineTech({
  react: { name: "React", icon: SiReact, color: "#61DAFB" },
  next: { name: "Next.js", icon: SiNextdotjs, color: CC },
  ts: { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  js: { name: "JavaScript (ES6+)", icon: SiJavascript, color: "#F7DF1E" },
  html: { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  tailwindVariants: {
    name: "Tailwind Variants",
    icon: Sparkles,
    color: "#38BDF8",
  },
  scss: { name: "SCSS", icon: SiSass, color: "#CC6699" },
  storybook: { name: "Storybook", icon: SiStorybook, color: "#FF4785" },
  reactRouter: {
    name: "React Router v7",
    icon: SiReactrouter,
    color: "#CA4245",
  },
  tanstackRouter: { name: "TanStack Router", icon: Route, color: "#F59E0B" },

  redux: { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
  reduxSaga: { name: "Redux Thunk", icon: SiRedux, color: "#999999" },
  zustand: { name: "Zustand", icon: Layers, color: "#A16207" },
  tanstackQuery: {
    name: "TanStack Query",
    icon: SiReactquery,
    color: "#FF4154",
  },
  context: { name: "React Context", icon: SiReact, color: "#61DAFB" },

  node: { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  express: { name: "Express.js", icon: SiExpress, color: CC },
  serverActions: { name: "Server Actions", icon: Zap, color: "#F59E0B" },
  rest: { name: "REST APIs", icon: Webhook, color: "#10B981" },
  swagger: { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
  redis: { name: "Redis", icon: SiRedis, color: "#DC382D" },
  bullmq: { name: "BullMQ", icon: Workflow, color: "#E11D48" },
  socketio: { name: "Socket.io", icon: SiSocketdotio, color: CC },
  nodemailer: { name: "Nodemailer", icon: Mail, color: "#22B573" },

  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  mssql: { name: "MS SQL", icon: Database, color: "#CC2927" },
  mongodb: { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  supabase: { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  prisma: { name: "Prisma ORM", icon: SiPrisma, color: CC },
  mongoose: { name: "Mongoose", icon: SiMongoose, color: "#880000" },

  ec2: { name: "AWS EC2", icon: Server, color: "#FF9900" },
  rds: { name: "AWS RDS", icon: Database, color: "#527FFF" },
  s3: { name: "AWS S3", icon: HardDrive, color: "#569A31" },
  iam: { name: "AWS IAM", icon: ShieldCheck, color: "#DD344C" },
  linux: { name: "Linux (Ubuntu)", icon: SiLinux, color: "#FCC624" },
  docker: { name: "Docker", icon: SiDocker, color: "#2496ED" },
  dockerHub: { name: "Docker Hub", icon: Container, color: "#1D63ED" },
  githubActions: {
    name: "GitHub Actions CI/CD",
    icon: SiGithubactions,
    color: "#2088FF",
  },
  autoDeploy: { name: "Automated deploys", icon: Rocket, color: "#F97316" },
  netlify: { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },

  nextauth: { name: "NextAuth", icon: KeyRound, color: "#A855F7" },
  jwt: { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
  oauth: { name: "OAuth", icon: LockKeyhole, color: "#EB5424" },
  zenstack: { name: "ZenStack Policies", icon: Fingerprint, color: "#F59E0B" },

  /* Software design & architecture */
  oop: { name: "OOP", icon: Boxes, color: "#0EA5E9" },
  cleanArch: { name: "Clean architecture", icon: Layers, color: "#14B8A6" },
  separation: {
    name: "Separation of concerns",
    icon: Blocks,
    color: "#8B5CF6",
  },
  frontendDesign: {
    name: "Frontend system design",
    icon: ComponentIcon,
    color: "#F43F5E",
  },
  backendDesign: {
    name: "Backend system design",
    icon: Network,
    color: "#22C55E",
  },
  multiTenancy: { name: "Multi-tenancy", icon: Building2, color: "#0D9488" },

  /* Security */
  owasp: { name: "OWASP Top 10", icon: ShieldAlert, color: "#EF4444" },
  sanitization: { name: "Data sanitization", icon: Eraser, color: "#F43F5E" },
  validation: { name: "Input validation", icon: Filter, color: "#F97316" },
  rbac: { name: "RBAC", icon: Users, color: "#6366F1" },
  secrets: { name: "Secrets management", icon: KeyRound, color: "#EAB308" },
  secureHeaders: {
    name: "CORS & secure headers",
    icon: Shield,
    color: "#06B6D4",
  },

  /* AI-assisted development */
  aiAssistants: { name: "AI coding assistants", icon: Bot, color: "#8B5CF6" },
  promptEng: { name: "Prompt engineering", icon: Sparkles, color: "#A855F7" },
  aiAutomation: {
    name: "Task automation",
    icon: Workflow,
    color: "#14B8A6",
  },
  aiTests: {
    name: "AI-assisted tests & docs",
    icon: FlaskConical,
    color: "#22C55E",
  },

  mui: { name: "Material UI", icon: SiMui, color: "#007FFF" },
  kendo: { name: "Kendo React", icon: ComponentIcon, color: "#FF6358" },
  antd: { name: "Ant Design", icon: SiAntdesign, color: "#0170FE" },
  radix: { name: "Radix UI", icon: SiRadixui, color: CC },
  shadcn: { name: "Shadcn UI", icon: Blocks, color: CC },
  styled: {
    name: "Styled Components",
    icon: SiStyledcomponents,
    color: "#DB7093",
  },

  playwright: { name: "Playwright", icon: Drama, color: "#2EAD33" },
  git: { name: "Git", icon: SiGit, color: "#F05032" },
  github: { name: "GitHub", icon: SiGithub, color: CC },
  vite: { name: "Vite", icon: SiVite, color: "#646CFF" },
  webpack: { name: "Webpack", icon: SiWebpack, color: "#8DD6F9" },
  eslint: { name: "ESLint", icon: SiEslint, color: "#4B32C3" },
  husky: { name: "Husky", icon: PawPrint, color: "#F59E0B" },
  figma: { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  elasticsearch: {
    name: "Elasticsearch",
    icon: SiElasticsearch,
    color: "#00A9E5",
  },
  cloudinary: { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
  recharts: { name: "Recharts", icon: BarChart3, color: "#22B5BF" },
});

export type TechKey = keyof typeof tech;
const pick = (...keys: TechKey[]) => keys.map((k) => tech[k]);

/* ---------- Skills (same groups as the resume) ---------- */

export const skills = [
  {
    category: "Frontend",
    items: pick(
      "react",
      "next",
      "ts",
      "js",
      "html",
      "tailwind",
      "tailwindVariants",
      "scss",
      "storybook",
      "reactRouter",
      "tanstackRouter",
    ),
  },
  {
    category: "State management",
    items: pick("redux", "reduxSaga", "zustand", "tanstackQuery", "context"),
  },
  {
    category: "Backend & APIs",
    items: pick(
      "node",
      "express",
      "serverActions",
      "rest",
      "swagger",
      "redis",
      "bullmq",
      "socketio",
      "nodemailer",
    ),
  },
  {
    category: "Databases & ORM",
    items: pick(
      "postgres",
      "mssql",
      "mongodb",
      "supabase",
      "prisma",
      "mongoose",
    ),
  },
  {
    category: "Design & architecture",
    items: pick(
      "oop",
      "cleanArch",
      "separation",
      "frontendDesign",
      "backendDesign",
      "multiTenancy",
    ),
  },
  {
    category: "Security",
    items: pick(
      "owasp",
      "sanitization",
      "validation",
      "rbac",
      "secrets",
      "secureHeaders",
    ),
  },
  {
    category: "Cloud, CI/CD & containers",
    items: pick(
      "ec2",
      "rds",
      "s3",
      "iam",
      "linux",
      "docker",
      "dockerHub",
      "githubActions",
      "autoDeploy",
    ),
  },
  { category: "Auth", items: pick("nextauth", "jwt", "oauth", "zenstack") },
  {
    category: "AI-assisted dev",
    items: pick("aiAssistants", "promptEng", "aiAutomation", "aiTests"),
  },
  {
    category: "UI libraries",
    items: pick("mui", "kendo", "antd", "radix", "shadcn", "styled"),
  },
  {
    category: "Testing & tooling",
    items: pick(
      "playwright",
      "git",
      "github",
      "vite",
      "webpack",
      "eslint",
      "husky",
      "figma",
      "elasticsearch",
    ),
  },
];

/* ---------- How I work ---------- */

export type WorkPrinciple = { title: string; icon: ElementType; text: string };

export const workPrinciples: WorkPrinciple[] = [
  {
    title: "Designed before coded",
    icon: Network,
    text: "I plan the system on both sides of the stack: rendering strategy, state and caching boundaries on the frontend; API design, data isolation, queues and scaling on the backend. OOP and clean architecture keep it easy to change.",
  },
  {
    title: "Secure by default",
    icon: ShieldCheck,
    text: "Every input is validated and sanitized. Access is enforced with JWT, role-based access and data-layer policies, secrets stay out of the code, and cloud access follows least privilege.",
  },
  {
    title: "AI-assisted, human-reviewed",
    icon: Bot,
    text: "I use AI tools to automate repetitive and manual work such as scaffolding, boilerplate, tests, docs and refactors, so I can ship faster. I review the output for correctness, accessibility and security before it merges.",
  },
  {
    title: "Automated delivery",
    icon: Rocket,
    text: "Docker containers and GitHub Actions pipelines build, test and deploy on every push, so releases are repeatable and need no manual steps.",
  },
];

export const softSkills = [
  "Problem solving",
  "Communication & collaboration",
  "Ownership & accountability",
  "Code reviews & mentoring",
  "Agile / Scrum",
  "Attention to detail",
  "Continuous learning",
];

/* ---------- Core stack (shown in the hero) ---------- */

export const coreStack = pick(
  "react",
  "next",
  "ts",
  "node",
  "express",
  "postgres",
  "prisma",
);

/* ---------- Experience (from the resume) ---------- */

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  points: string[];
  tech: Tech[];
};

export const experience: Experience[] = [
  {
    company: "RaraLabs",
    role: "React / Next.js Developer",
    period: "Feb 2026 – Present",
    current: true,
    summary:
      "Frontend for RAPID, an API banking platform that connects banks' core systems to fintechs, ERPs and corporate clients.",
    points: [
      "Built type-safe routing with TanStack Router across multiple apps, with REST data loaded through route loaders and actions, plus caching and route-level error handling",
      "Built an in-house design system of accessible, reusable components on Radix UI, Tailwind CSS and Tailwind Variants",
      "Built dashboards for payment status, corporate onboarding, API consent management and data visualization",
      "Improved Core Web Vitals with code splitting, lazy loading, memoization and render profiling",
    ],
    tech: pick("react", "ts", "tanstackRouter", "radix", "tailwind", "rest"),
  },
  {
    company: "3ptrades Pvt. Ltd. / xRDigital Inc.",
    role: "Full Stack Developer",
    period: "Jan 2024 – Feb 2026",
    summary:
      "Full stack work on SaaS products: an aviation PLM platform and an AI-agent fitness booking app.",
    points: [
      "Built React, Next.js (SSR/SSG) and TypeScript apps and led frontend architecture decisions",
      "Built REST APIs with Next.js API routes, Server Actions, Prisma, PostgreSQL and ZenStack access policies",
      "Built Node.js and Express.js services where AI agents handle bookings, notifications and third-party confirmations, with queue-driven follow-ups and email",
      "Implemented a JWT access + refresh token flow: access token kept in memory, refresh token in an HttpOnly cookie, automatic refresh through Axios interceptors",
      "Reviewed code and mentored junior developers",
    ],
    tech: pick(
      "next",
      "react",
      "ts",
      "node",
      "express",
      "prisma",
      "postgres",
      "tanstackQuery",
      "zenstack",
      "jwt",
    ),
  },
  {
    company: "Podamibe Nepal Pvt. Ltd.",
    role: "React Developer",
    period: "Jun 2022 – Nov 2023",
    summary: "Enterprise dashboards and payment products.",
    points: [
      "Built dashboards and enterprise apps with React, Redux Toolkit, RTK Query and MUI",
      "Turned Figma designs into pixel-perfect, accessible UIs and kept the design system consistent",
      "Worked in Agile sprints with cross-functional teams",
    ],
    tech: pick("react", "redux", "mui", "styled", "scss"),
  },
  {
    company: "Quantum IT Solutions",
    role: "React Developer",
    period: "Dec 2020 – Apr 2022",
    summary: "Single-page apps for e-commerce and e-learning.",
    points: [
      "Built component-based SPAs in React and modern JavaScript, integrated with REST APIs",
      "Built responsive, accessible interfaces with SCSS and Styled Components",
    ],
    tech: pick("react", "js", "scss", "styled", "rest"),
  },
  {
    company: "NBIT Pvt. Ltd.",
    role: ".NET Developer",
    period: "Feb 2019 – Jan 2020",
    summary: "Data-driven web apps with ASP.NET Core MVC and SQL.",
    points: [
      "Built ASP.NET Core MVC apps with Entity Framework and C#, and wrote optimized SQL queries",
    ],
    tech: pick("mssql"),
  },
];

export const education = {
  degree: "BSc in Computer Science & Information Technology (CSIT)",
  school: "Tribhuvan University, Institute of Science and Technology",
  period: "2014 – 2018",
};

/* ---------- Projects ---------- */

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "api" | "docs" | "code";
};
export type Project = {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "Backend";
  summary: string;
  highlights: string[];
  tech: Tech[];
  accent: string;
  icon: ElementType;
  featured?: boolean;
  links: ProjectLink[]; // add { label: "Code", href: "...", kind: "code" } for GitHub repos
};

export const projectFilters = [
  "All",
  "Full Stack",
  "Frontend",
  "Backend",
] as const;

const projectList: Project[] = [
  {
    id: "real-estate",
    title: "Multi-tenant real estate SaaS",
    category: "Full Stack",
    featured: true,
    accent: "#0D9488",
    icon: Building2,
    summary:
      "Property listings, a public user portal and tenant dashboards on a PERN stack. Every tenant's data is isolated, and the backend ships itself to AWS on each push.",
    highlights: [
      "Tenant-isolated PostgreSQL data with Prisma ORM v7, layered Express/TypeScript backend and Nodemailer emails",
      "JWT auth with role-based authorization, input validation and data sanitization",
      "All endpoints documented with Swagger",
      "Dockerized backend: GitHub Actions builds the image, pushes it to Docker Hub, then EC2 pulls it and restarts the container, with credentials kept in GitHub Secrets",
      "Ubuntu EC2 backend, RDS database, S3 file storage and least-privilege IAM access; frontend on Netlify",
    ],
    tech: pick(
      "next",
      "react",
      "ts",
      "shadcn",
      "tailwind",
      "node",
      "express",
      "prisma",
      "postgres",
      "jwt",
      "sanitization",
      "swagger",
      "ec2",
      "rds",
      "s3",
      "iam",
      "linux",
      "docker",
      "dockerHub",
      "githubActions",
    ),
    links: [
      {
        label: "Admin Portal",
        href: "https://realestatemdn.netlify.app/",
        kind: "live",
      },
      {
        label: "User portal",
        href: "https://gharjaggarealty.vercel.app",
        kind: "live",
      },
      {
        label: "REST API Backend",
        href: "https://madan-realestate-api.duckdns.org/",
        kind: "api",
      },
    ],
  },
  {
    id: "plm",
    title: "Materiel Insights: PLM dashboard",
    category: "Full Stack",
    accent: "#0284C7",
    icon: Plane,
    summary:
      "Aircraft management SaaS for aviation: lifecycle tracking, bills of materials, maintenance schedules and parts inventory.",
    highlights: [
      "Reusable components and customizable dashboards",
      "ZenStack access policies, Prisma, Server Actions and TanStack Query for data",
      "Query tuning and memoization for scale",
    ],
    tech: pick(
      "next",
      "react",
      "kendo",
      "scss",
      "prisma",
      "postgres",
      "tanstackQuery",
      "zenstack",
    ),
    links: [],
  },
  {
    id: "banking",
    title: "RAPID API banking platform",
    category: "Frontend",
    accent: "#4F46E5",
    icon: Landmark,
    summary:
      "API banking platform that gives banks one secure, consent-driven integration point for their core banking and related systems. I build the frontend: reusable UI, dashboards and API integration.",
    highlights: [
      "Frontend integration of the RAPID API layer, where every flow follows customer consent, security and compliance rules",
      "Reusable UI interfaces and components on Radix UI, Tailwind and Tailwind Variants, shared across products",
      "Secure API integration using schema-based patterns for type-safe, validated data",
      "Type-safe routing with TanStack Router loaders and actions",
      "Real-time transaction and payment status dashboards, responsive and accessible",
    ],
    tech: pick(
      "tanstackRouter",
      "radix",
      "ts",
      "tailwind",
      "tailwindVariants",
      "rest",
    ),
    links: [],
  },

  {
    id: "smart-gateway",
    title: "Smart Gateway payments",
    category: "Frontend",
    accent: "#059669",
    icon: CreditCard,
    summary:
      "One API for eSewa, Khalti, Connect IPS and bank or card payments, with a merchant portal to follow every transaction.",
    highlights: [
      "Merchant admin portal with real-time payment status",
      "Recharts dashboards across all providers",
      "Secure REST payment workflows",
    ],
    tech: pick("react", "ts", "mui", "redux", "reduxSaga", "recharts"),
    links: [],
  },
  {
    id: "piiink",
    title: "Piiink community platform",
    category: "Frontend",
    accent: "#E11D48",
    icon: HeartHandshake,
    summary:
      "Customers shop with nearby merchants and each purchase supports a charity or club they choose.",
    highlights: [
      "Role-based dashboards",
      "Redux Toolkit + Saga state flow",
      "Pixel-perfect design implementation",
    ],
    tech: pick("react", "redux", "reduxSaga", "mui"),
    links: [],
  },
  {
    id: "blog-cms",
    title: "Blog CMS API",
    category: "Backend",
    accent: "#D97706",
    icon: FileText,
    summary:
      "Content management API with JWT auth, media uploads and an automated test-and-deploy pipeline.",
    highlights: [
      "Swagger docs for every endpoint",
      "Multer + Cloudinary uploads for images, PDFs and video",
      "GitHub Actions deploys to Render",
    ],
    tech: pick(
      "node",
      "express",
      "mongodb",
      "jwt",
      "swagger",
      "cloudinary",
      "githubActions",
    ),
    links: [
      {
        label: "API docs",
        href: "https://blog-cms-hn17.onrender.com/api-docs/",
        kind: "docs",
      },
    ],
  },
  {
    id: "chat",
    title: "Real-time chat app",
    category: "Full Stack",
    accent: "#7C3AED",
    icon: MessageCircle,
    summary: "Instant two-way messaging on the MERN stack with live presence.",
    highlights: [
      "Message delivery events over WebSockets",
      "Online/offline status and live updates",
    ],
    tech: pick("react", "node", "express", "mongodb", "socketio"),
    links: [],
  },
  {
    id: "ebidhya",
    title: "Ebidhya e-learning",
    category: "Frontend",
    accent: "#EA580C",
    icon: GraduationCap,
    summary:
      "Student and admin interfaces for an e-learning platform, mobile-first.",
    highlights: ["Token-based JWT authentication", "Axios API consumption"],
    tech: pick("react", "antd", "scss", "jwt", "rest"),
    links: [],
  },
];

// Order shown on the site: work using the target stack (React, Next.js,
// Node.js, Express, PostgreSQL, Prisma) first.
const PROJECT_ORDER = [
  "real-estate",
  "plm",
  "blog-cms",
  "banking",
  "chat",
  "smart-gateway",
  "piiink",
  "ebidhya",
];

export const projects: Project[] = [...projectList].sort(
  (a, b) => PROJECT_ORDER.indexOf(a.id) - PROJECT_ORDER.indexOf(b.id),
);
