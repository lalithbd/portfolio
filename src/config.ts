// Central place for personal/site details — update these values to customize
// the portfolio. Components import from here instead of hardcoding them.

// Base path for asset URLs — guaranteed to end with "/". Handles both
// user sites ("/") and project sites ("/<repo>") on GitHub Pages.
const rawBase = import.meta.env.BASE_URL;
export const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export const siteConfig = {
  name: "Lalith Rupasinghe",
  title: "Backend Developer",
  description:
    "Lalith Rupasinghe - Backend Developer building reliable APIs, services, and distributed systems.",
  location: "Malaysia",
  email: "lalithbuddhika16@gmail.com",
  github: "https://github.com/lalithbd",
  linkedin: "https://www.linkedin.com/in/lalith-rupasinghe/",
  cvFile: "Lalith_Rupasinghe_CV.pdf",
};

export interface Skill {
  name: string;
  level?: number; // 0–5, renders as dots; omit to hide
  learning?: boolean; // renders a "learning" badge
}

export interface SkillCard {
  title: string;
  skills: (Skill | string)[];
}

export const skillCards: SkillCard[] = [
  {
    title: "Languages",
    skills: [
      { name: "Java", level: 5 },
      { name: "Go", level: 2, learning: true },
      { name: "SQL", level: 4 },
      { name: "Bash", level: 3 },
    ],
  },
  {
    title: "Backend & Frameworks",
    skills: [
      { name: "Spring Boot", level: 5 },
      { name: "REST APIs", level: 5 },
      { name: "JPA / Hibernate", level: 4 },
      "Microservices",
    ],
  },
  {
    title: "Data & Messaging",
    skills: [
      { name: "MySQL", level: 5 },
      { name: "PostgreSQL", level: 4 },
      { name: "Redis", level: 4 },
      { name: "Kafka", level: 4 },
      { name: "Oracle", level: 4 },
    ],
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", level: 4 },
      { name: "Docker", level: 3 },
      "Maven / Gradle",
      "Linux",
      "CI/CD",
    ],
  },
];

export interface Project {
  title: string;
  description: string;
  // Lifecycle status — keep to this scheme: Live | In development | Complete
  status: string;
  image: string;
  width: number;
  height: number;
  link: string;
}

export const codeProjects: Project[] = [
  {
    title: "AI-powered-email-triage",
    description:
      "Self-hosted email triage — classifies and summarizes mail with a local LLM, Quarkus backend.",
    status: "Live",
    image: `${base}images/triage.webp`,
    width: 2988,
    height: 796,
    link: "https://github.com/lalithbd/AI-powered---email-triage",
  },
  {
    title: "Spring Authorization Server",
    description:
      "OAuth2 / OpenID Connect authorization server built on Spring Authorization Server.",
    status: "In development",
    image: `${base}images/spring_sec.webp`,
    width: 1280,
    height: 720,
    link: "https://github.com/lalithbd/authorization-server",
  },
  {
    title: "MCP Server with Spring AI",
    description:
      "MCP server that exposes tools to AI agents, built with Spring AI.",
    status: "Complete",
    image: `${base}images/mcp.webp`,
    width: 1024,
    height: 1024,
    link: "https://github.com/lalithbd/mcp-with-spring-ai",
  },
];

export interface Doc {
  title: string;
  description: string;
  type: string; // e.g. "Guide", "Write-up", "API docs"
  link: string;
}

export const docs: Doc[] = [
  {
    title: "AI-Ready with Spring AI and MCP",
    description:
      "Make Your Spring Application AI-Ready with Spring AI and MCP",
    type: "Guide",
    link: "https://medium.com/@lalithbuddhika16/make-your-spring-application-ai-ready-with-spring-ai-and-mcp-47c26f858942",
  },
  {
    title: "Self-Hosted Email Triage",
    description:
      "Self-Hosted Email Triage Service with Quarkus and a Local LLM",
    type: "Write-up",
    link: "https://medium.com/@lalithbuddhika16/self-hosted-email-triage-service-with-quarkus-and-a-local-llm-8fbf8d498382",
  },
];

export interface Hobby {
  icon: string; // text glyph shown large on the card
  title: string;
  description: string;
  link?: string;
  linkLabel?: string;
}

// Chess gets the wide feature card; the rest render as small cards.
export const featuredHobby: Hobby = {
  icon: "♞",
  title: "Chess",
  description:
    "Rapid player. Always up for a game — challenge me or follow along on my profile.",
  link: "https://www.chess.com/member/llbd",
  linkLabel: "Chess.com profile",
};

export const hobbies: Hobby[] = [
  {
    icon: "♪",
    title: "Music",
    description: "Always something playing while I code.",
  },
  {
    icon: "✈",
    title: "Travel",
    description: "Exploring new places whenever I get the chance.",
  },
];
