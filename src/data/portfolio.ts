export type SurfaceTone = "primary" | "secondary" | "accent" | "paper";

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  category: string;
  stack: string[];
  url: string;
  year: string;
  accentLabel: string;
  previewVariant: "workspace" | "mobile" | "local-ai";
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
}

export interface TechItem {
  name: string;
  short: string;
  group: "ui" | "mobile" | "backend" | "core";
}

export interface SocialLink {
  id: "github" | "linkedin" | "instagram" | "x" | "email";
  label: string;
  handle: string;
  href: string;
}

export const portfolioData = {
  identity: {
    availability: "OPEN TO OPPORTUNITIES",
    greeting: "Hi, I'm",
    firstName: "Ajo.",
    fullName: "Ajo Alex",
    role: "Software Engineer & Product Builder",
    intro:
      "I build thoughtful digital products, scalable applications, and experiences that connect technology with real-world problems.",
    location: "Kerala, India",
    timezone: "Asia/Kolkata",
  },

  profile: {
    /**
     * Drop your portrait in `/public/images/portrait.jpg` and set:
     * imageSrc: "/images/portrait.jpg"
     */
    imageSrc: null as string | null,
    imageAlt: "Portrait of Ajo Alex in natural warm lighting",
    caption: "Ajo Alex · Kochi, Kerala",
    frameMeta: "35mm · Natural Light",
  },

  about: {
    label: "ABOUT ME",
    copy: "I’m a software engineer with a passion for building products, exploring emerging technologies, and turning ambitious ideas into working solutions.",
  },

  techStack: [
    { name: "React", short: "Rc", group: "ui" },
    { name: "React Native", short: "RN", group: "mobile" },
    { name: "TypeScript", short: "TS", group: "core" },
    { name: "Next.js", short: "Nx", group: "ui" },
    { name: "Expo", short: "Ex", group: "mobile" },
    { name: "Redux", short: "Rx", group: "core" },
    { name: "Supabase", short: "Sb", group: "backend" },
    { name: "Firebase", short: "Fb", group: "backend" },
    { name: "Tailwind CSS", short: "Tw", group: "ui" },
  ] satisfies TechItem[],

  projects: [
    {
      id: "penzil-notes",
      name: "Penzil Studio",
      description:
        "Local-first AI writing & product spec workspace built for fast engineering teams.",
      category: "DEVELOPER TOOLS",
      stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      url: "https://github.com",
      year: "2026",
      accentLabel: "01 · FEATURED",
      previewVariant: "workspace",
    },
    {
      id: "kairo-mobile",
      name: "Kairo Habit",
      description:
        "Calm cross-platform focus companion with offline-first sync and tactile haptics.",
      category: "MOBILE PRODUCT",
      stack: ["React Native", "Expo", "TypeScript", "Firebase"],
      url: "https://github.com",
      year: "2025",
      accentLabel: "02 · MOBILE",
      previewVariant: "mobile",
    },
    {
      id: "ollama-lens",
      name: "Ollama Lens",
      description:
        "Minimal desktop & web workbench for benchmarking local LLMs and structured prompts.",
      category: "LOCAL AI",
      stack: ["React", "TypeScript", "Redux", "Tailwind CSS"],
      url: "https://github.com",
      year: "2026",
      accentLabel: "03 · AI LAB",
      previewVariant: "local-ai",
    },
  ] satisfies ProjectItem[],

  experience: {
    yearsTotal: "4+ YRS",
    items: [
      {
        id: "exp-1",
        role: "Software Engineer",
        company: "Product Studio · Full-Stack & Mobile",
        period: "2024 — Present",
        location: "Kerala, India",
        current: true,
      },
      {
        id: "exp-2",
        role: "Frontend & Mobile Developer",
        company: "Digital Craft Labs",
        period: "2022 — 2024",
        location: "Remote",
        current: false,
      },
    ] satisfies ExperienceItem[],
  },

  exploring: [
    "Local AI and LLMs",
    "AI-powered applications",
    "Developer tools",
    "Product engineering",
  ],

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@ajoalex",
      href: "https://github.com",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/ajoalex",
      href: "https://linkedin.com",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@ajo.alex",
      href: "https://instagram.com",
    },
    {
      id: "x",
      label: "X",
      handle: "@ajoalex_dev",
      href: "https://x.com",
    },
    {
      id: "email",
      label: "Email",
      handle: "hello@ajoalex.dev",
      href: "mailto:hello@ajoalex.dev",
    },
  ] satisfies SocialLink[],

  contact: {
    headline: "Have something interesting in mind?",
    subheadline: "Let's build something.",
    email: "hello@ajoalex.dev",
    ctaLabel: "Send a note",
  },

  footer: {
    copyright: "© 2026 Ajo Alex.",
    location: "Based in India",
    status: "Available for select work",
  },
};
