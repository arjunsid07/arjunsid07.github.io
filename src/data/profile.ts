// ─────────────────────────────────────────────────────────────
//  Single source of truth for all portfolio content.
//  Edit this file to update text, links, skills and experience.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Arjun Sidana",
  firstName: "Arjun",
  lastName: "Sidana",
  role: "Full-Stack Developer",
  roles: [
    "Full-Stack Developer",
    "Senior Experience Engineer",
    "React & Next.js Specialist",
    "GenAI Integrator",
    "Node · Java · Python Engineer",
  ],
  location: "Noida, Uttar Pradesh, India",
  email: "sidanaarjun7@gmail.com",
  linkedin: "https://www.linkedin.com/in/arjun-sidana",
  github: "https://github.com/arjunsid07",
  resume: "/Arjun_Sidana_Resume.pdf",
  summary:
    "Full-stack developer with around 7 years of experience building scalable web applications with ReactJS and NodeJS, Java or Python (FastAPI). Skilled in UI design, developing APIs, and integrating GenAI solutions into real products.",
  stats: [
    { value: 7, suffix: "+", label: "Years building for the web" },
    { value: 60, suffix: "%", label: "Faster EMR load times" },
    { value: 1500, suffix: "", label: "Form fields in one module" },
    { value: 3, suffix: "", label: "Own products built" },
  ],
};

export type Tech = {
  name: string;
  icon: string; // key into the icon registry (src/components/icons.tsx)
  color: string; // brand colour used for glows & transitions
  category: "Language" | "Framework" | "Library" | "Tooling" | "AI";
  blurb: string;
};

// Spotlight technologies: each gets its own full-screen scroll transition.
export const spotlight: Tech[] = [
  { name: "JavaScript", icon: "js", color: "#F7DF1E", category: "Language", blurb: "ES6+ fluency: the foundation for every interface I've shipped since 2019." },
  { name: "TypeScript", icon: "ts", color: "#3178C6", category: "Language", blurb: "Strictly-typed React and Node codebases at Lloyds, Eyecare Partners and Hilti." },
  { name: "ReactJS", icon: "react", color: "#61DAFB", category: "Framework", blurb: "Seven years of component architecture, performance tuning and large form systems." },
  { name: "Next.js", icon: "next", color: "#FFFFFF", category: "Framework", blurb: "App Router, static export and server rendering for fast, SEO-friendly products." },
  { name: "Node.js", icon: "node", color: "#5FA04E", category: "Framework", blurb: "REST APIs, MCP servers and tooling, with NestJS for structured services." },
  { name: "Java", icon: "java", color: "#F89820", category: "Language", blurb: "Spring Boot microservices built during the GlobalLogic engagements." },
  { name: "Python · FastAPI", icon: "fastapi", color: "#05998B", category: "Framework", blurb: "Async, typed REST APIs with FastAPI and Pydantic, plus Python glue for GenAI and LLM pipelines." },
  { name: "GenAI · LangChain", icon: "langchain", color: "#1C9C7C", category: "AI", blurb: "LangChain, LangGraph and OpenAI agents, including an MCP trip-planner POC." },
];

// Every tag, used for the assembling tag-cloud and marquees.
export const allTags: Pick<Tech, "name" | "icon" | "color">[] = [
  { name: "JavaScript", icon: "js", color: "#F7DF1E" },
  { name: "TypeScript", icon: "ts", color: "#3178C6" },
  { name: "Java", icon: "java", color: "#F89820" },
  { name: "Python", icon: "python", color: "#3776AB" },
  { name: "SQL · Postgres", icon: "postgres", color: "#4169E1" },
  { name: "HTML5", icon: "html", color: "#E34F26" },
  { name: "CSS3", icon: "css", color: "#2965F1" },
  { name: "ReactJS", icon: "react", color: "#61DAFB" },
  { name: "Next.js", icon: "next", color: "#FFFFFF" },
  { name: "Node.js", icon: "node", color: "#5FA04E" },
  { name: "NestJS", icon: "nest", color: "#E0234E" },
  { name: "Spring Boot", icon: "spring", color: "#6DB33F" },
  { name: "FastAPI", icon: "fastapi", color: "#05998B" },
  { name: "Redux", icon: "redux", color: "#764ABC" },
  { name: "Material-UI", icon: "mui", color: "#007FFF" },
  { name: "Styled Components", icon: "styled", color: "#DB7093" },
  { name: "Testing Library", icon: "rtl", color: "#E33332" },
  { name: "Jest", icon: "jest", color: "#C21325" },
  { name: "Playwright", icon: "playwright", color: "#2EAD33" },
  { name: "Cucumber", icon: "cucumber", color: "#23D96C" },
  { name: "MongoDB", icon: "mongo", color: "#47A248" },
  { name: "React Native", icon: "react", color: "#61DAFB" },
  { name: "Expo", icon: "expo", color: "#FFFFFF" },
  { name: "Supabase", icon: "supabase", color: "#3ECF8E" },
  { name: "SQLite", icon: "sqlite", color: "#44A8E0" },
  { name: "Git", icon: "git", color: "#F05032" },
  { name: "Docker", icon: "docker", color: "#2496ED" },
  { name: "AWS", icon: "aws", color: "#FF9900" },
  { name: "VS Code", icon: "vscode", color: "#007ACC" },
  { name: "IntelliJ", icon: "intellij", color: "#FE315D" },
  { name: "GitHub Copilot", icon: "copilot", color: "#C9D1D9" },
  { name: "Claude Code", icon: "claude", color: "#D97757" },
  { name: "Cursor", icon: "cursor", color: "#E6E6E6" },
  { name: "MCP", icon: "mcp", color: "#A78BFA" },
  { name: "LangChain", icon: "langchain", color: "#1C9C7C" },
  { name: "LangGraph", icon: "langchain", color: "#38BDF8" },
  { name: "OpenAI", icon: "openai", color: "#10A37F" },
];

// Skills orbiting in the hero galaxy (names must match entries in allTags).
export const galaxySkills = [
  "ReactJS", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python",
  "FastAPI", "Java", "Spring Boot", "LangChain", "OpenAI", "AWS",
];

// Everything else orbits in the outer asteroid belt, grouped for its tooltip.
export const beltGroups: Record<string, string> = {
  HTML5: "Front end", CSS3: "Front end", Redux: "Front end", "Material-UI": "Front end", "Styled Components": "Front end",
  "React Native": "Mobile", Expo: "Mobile",
  NestJS: "Back end", "SQL · Postgres": "Data", MongoDB: "Data", Supabase: "Data", SQLite: "Data",
  "Testing Library": "Testing", Jest: "Testing", Playwright: "Testing", Cucumber: "Testing",
  Git: "DevOps", Docker: "DevOps", "VS Code": "Tooling", IntelliJ: "Tooling",
  "GitHub Copilot": "AI tooling", "Claude Code": "AI tooling", Cursor: "AI tooling", MCP: "GenAI", LangGraph: "GenAI",
};

// Tooltip details for the galaxy skill planets (keys match galaxySkills).
export const skillDetails: Record<string, { category: string; blurb: string; usedAt: string }> = {
  ReactJS: { category: "UI library", blurb: "Seven years of component architecture, large form systems and performance tuning.", usedAt: "Leading Response · Lloyds · Eyecare Partners · Hilti" },
  "Next.js": { category: "Framework", blurb: "App Router, server rendering and static export for fast, SEO-friendly products.", usedAt: "Sidana Suits · this portfolio" },
  TypeScript: { category: "Language", blurb: "Strictly-typed front ends and Node services across every recent project.", usedAt: "Leading Response · Lloyds · Eyecare Partners · Even Pay" },
  JavaScript: { category: "Language", blurb: "ES6+ since 2019: the foundation for everything I've shipped.", usedAt: "Hilti · every project since" },
  "Node.js": { category: "Runtime", blurb: "REST APIs, MCP servers and tooling, with NestJS for structured services.", usedAt: "Trip Planner MCP · Publicis Sapient programme" },
  Python: { category: "Language", blurb: "Backend services and scripting, paired with FastAPI for APIs and GenAI pipelines.", usedAt: "APIs · GenAI tooling" },
  FastAPI: { category: "Framework", blurb: "Async, typed REST APIs with Pydantic validation and auto-generated OpenAPI docs.", usedAt: "Python services" },
  Java: { category: "Language", blurb: "Microservices development during the GlobalLogic engagements.", usedAt: "Eyecare Partners" },
  "Spring Boot": { category: "Framework", blurb: "REST microservices behind the practice-operations platform.", usedAt: "Eyecare Partners" },
  LangChain: { category: "GenAI", blurb: "LangChain and LangGraph agents orchestrating tool calls end to end.", usedAt: "Trip Planner MCP server" },
  OpenAI: { category: "GenAI", blurb: "GPT models for reasoning, tool use and itinerary generation in agentic apps.", usedAt: "Trip Planner MCP server" },
  AWS: { category: "Cloud", blurb: "Hands-on with core AWS services during the full-cycle engineering programme.", usedAt: "Publicis Sapient programme" },
};

/** One client engagement inside a company. */
export type Engagement = {
  client: string;
  title?: string;
  period?: string;
  points: string[];
  stack: string[];
};

/** A company, with the client projects worked on there (most recent first). */
export type Job = {
  company: string;
  period: string;
  location: string;
  accent: string;
  engagements: Engagement[];
};

export const experience: Job[] = [
  {
    company: "Publicis Sapient",
    period: "Dec 2023 — Present",
    location: "Noida, UP",
    accent: "#A78BFA",
    engagements: [
      {
        client: "Lloyds Bank",
        title: "Senior Experience Engineer",
        period: "Dec 2023 — Mar 2026",
        points: [
          "Built secure, scalable banking modules on Lloyds' internal UI framework and component library.",
          "Automated end-to-end testing with Playwright and Cucumber.",
          "Developed a GenAI-powered Trip Planner MCP server POC with LangChain, LangGraph and OpenAI, improving user guidance and automating trip-planning workflows.",
          "Completed a 6-month full-cycle engineering programme covering design patterns, NestJS, AWS, NodeJS and MongoDB.",
          "Managed a team of 3 UI developers: planning, code reviews and implementation strategy.",
        ],
        stack: ["ReactJS", "TypeScript", "Styled Components", "Context API", "Axios", "Playwright", "LangGraph"],
      },
      {
        client: "Leading Response",
        title: "Senior Experience Engineer",
        period: "Apr 2026 — Present",
        points: [
          "Built and launched the MVP of Leading Response's new portal from scratch in 5 months, on a micro-frontend platform (Vite Module Federation) hosting independent Campaigns and Platform apps.",
          "Both apps consume a shared component library (@lr/core) built with React 19, TypeScript, Tailwind CSS and Radix/shadcn.",
          "Led the initial assessment and project setup, comparing candidate libraries and optimising the application bundle.",
          "Developed atomic and molecular UI components and maintain the core library, including a reusable React Hook Form wrapper.",
          "Accelerated delivery with Claude Code and Slingshot (Publicis Sapient's in-house AI platform), authoring project-specific context files for the AI assistants.",
        ],
        stack: ["React 19", "TypeScript", "Vite Module Federation", "Tailwind CSS", "Radix/shadcn", "React Hook Form", "Claude Code"],
      },
    ],
  },
  {
    company: "GlobalLogic",
    period: "Jul 2019 — Dec 2023",
    location: "Noida, UP",
    accent: "#22D3EE",
    engagements: [
      {
        client: "Eyecare Partners",
        title: "Associate Consultant",
        period: "Dec 2020 — Dec 2023",
        points: [
          "Delivered a digital support system that cut patient wait times by 25%.",
          "Improved medical-record module performance by 60% (20s → 8s) with memoization, limited form subscriptions and fewer API calls.",
          "Led a team of 5 UI developers on an EMR module with 1,500 form fields, autosave and advanced state management; it was later sold as a standalone product.",
          "Created custom input components using DevExtreme and MUI.",
        ],
        stack: ["ReactJS", "TypeScript", "Redux", "React Final Form", "DevExtreme", "MUI"],
      },
      {
        client: "Hilti",
        title: "Senior Software Engineer",
        period: "Jul 2019 — Dec 2020",
        points: [
          "Worked on Hilti's enterprise asset-management platform.",
          "Developed multi-level hierarchical list structures and dynamic filters with full CRUD operations.",
        ],
        stack: ["JavaScript", "ReactJS", "Redux Saga", "Redux Form", "Styled Components", "Jest/Enzyme"],
      },
    ],
  },
];

export type Project = {
  title: string;
  tag: string;
  description: string;
  metric: string;
  metricLabel: string;
  stack: string[];
  gradient: [string, string];
  link?: string; // live URL: shows a "Visit" button
  image?: "sidana" | "evenpay" | "pocket"; // real screenshot / store artwork (src/assets/projects)
  imageStyle?: "browser" | "full"; // browser = framed website screenshot, full = edge-to-edge artwork
  mock?: "agent" | "emr" | "ops" | "bank" | "assets"; // illustrative UI for NDA client work
  mockUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Sidana Suits",
    tag: "E-commerce · Live",
    description:
      "A full-stack storefront for my family's suit house in Haridwar, trading since 1971. It has a filterable catalogue, product pages, a home-trial booking flow, WhatsApp ordering, order tracking and an admin panel for featured products.",
    metric: "1971",
    metricLabel: "Heritage brand, now online",
    stack: ["Next.js", "React", "Supabase", "Postgres", "WhatsApp"],
    gradient: ["#B45309", "#E11D48"],
    link: "https://sidanasuits.in",
    image: "sidana",
    imageStyle: "browser",
  },
  {
    title: "Even Pay",
    tag: "Android App · FinTech",
    description:
      "An offline-first expense splitter. Device-minted IDs, a SQLite mirror and an ordered outbox sync to Supabase Postgres with row-level security. Balances are derived and never stored, and money is held in integer minor units with largest-remainder splits.",
    metric: "100%",
    metricLabel: "Works offline",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "SQLite"],
    gradient: ["#059669", "#0EA5E9"],
    link: "https://evenpay.co.in",
    image: "evenpay",
    imageStyle: "full",
  },
  {
    title: "Pocket Scanner",
    tag: "Android App · Utility",
    description:
      "A private, offline document scanner. ML Kit edge detection captures pages, which are assembled into (optionally encrypted) PDFs and indexed locally in SQLite. No account, no cloud and no uploads.",
    metric: "0",
    metricLabel: "Bytes uploaded",
    stack: ["React Native", "Expo", "ML Kit", "pdf-lib", "SQLite"],
    gradient: ["#0D9488", "#22D3EE"],
    link: "https://evenpay.co.in/pocket-scanner/",
    image: "pocket",
    imageStyle: "full",
  },
  {
    title: "Trip Planner MCP Server",
    tag: "GenAI · POC",
    description:
      "An agentic trip-planning assistant exposed as an MCP server. LangGraph orchestrates tool calls while OpenAI models reason over itineraries, guiding users and automating planning workflows end to end.",
    metric: "MCP",
    metricLabel: "Agent protocol",
    stack: ["LangChain", "LangGraph", "OpenAI", "Node.js", "MCP"],
    gradient: ["#7C3AED", "#06B6D4"],
    mock: "agent",
    mockUrl: "trip-planner · mcp",
  },
  {
    title: "Electronic Medical Records",
    tag: "Healthcare · Product",
    description:
      "A 1,500-field EMR module with autosave and fine-grained form subscriptions, led with a team of five developers and later sold as a standalone product.",
    metric: "60%",
    metricLabel: "Faster load (20s → 8s)",
    stack: ["ReactJS", "TypeScript", "React Final Form", "Redux"],
    gradient: ["#0EA5E9", "#22C55E"],
    mock: "emr",
    mockUrl: "emr · patient chart",
  },
  {
    title: "Practice Operations Suite",
    tag: "Healthcare · Platform",
    description:
      "A digital support system that transformed Eyecare Partners' medical-practice operations, built with React, Redux, React Final Form and DevExtreme.",
    metric: "25%",
    metricLabel: "Shorter patient waits",
    stack: ["ReactJS", "Redux", "DevExtreme", "Spring Boot"],
    gradient: ["#F59E0B", "#EF4444"],
    mock: "ops",
    mockUrl: "practice · operations",
  },
  {
    title: "Digital Banking Modules",
    tag: "FinTech · Lloyds Bank",
    description:
      "Secure, scalable banking modules built on Lloyds' internal design system and covered by Playwright and Cucumber BDD automation.",
    metric: "3",
    metricLabel: "Engineers led",
    stack: ["ReactJS", "TypeScript", "Styled Components", "Playwright"],
    gradient: ["#A855F7", "#EC4899"],
    mock: "bank",
    mockUrl: "banking · accounts",
  },
  {
    title: "Asset Management Platform",
    tag: "Enterprise · Hilti",
    description: "Multi-level hierarchical asset trees with dynamic filtering and full CRUD, built for Hilti.",
    metric: "CRUD",
    metricLabel: "Hierarchies + dynamic filters",
    stack: ["ReactJS", "Redux Saga", "Redux Form", "Jest"],
    gradient: ["#EF4444", "#F97316"],
    mock: "assets",
    mockUrl: "assets · fleet",
  },
];

export const achievements = [
  { title: "Excellence Award", org: "Publicis Sapient", detail: "Recognised for outstanding team collaboration.", icon: "award" },
  { title: "League Extraordinaire", org: "GlobalLogic", detail: "GlobalLogic's highest organisation-level achievement.", icon: "crown" },
  { title: "Star Performer ×3", org: "GlobalLogic", detail: "Star performer three years in a row.", icon: "star" },
  { title: "Hackathon Winner", org: "GlobalLogic · AI/ML", detail: "Winner of the GlobalLogic AI/ML hackathon.", icon: "trophy" },
];

export const education = {
  degree: "B.Tech in Computer Engineering",
  school: "G.B. Pant University of Agriculture & Technology",
  period: "2015 — 2019",
  score: "7.42 CGPA",
};
