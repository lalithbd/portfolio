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
  location: "Malaysia, Sri Lanka",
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
