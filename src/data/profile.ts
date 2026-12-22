import type { BrandKey } from "./brandIcons";

export type StackItem = {
  name: string;
  icon: BrandKey;
};

export type StackGroup = {
  title: string;
  blurb: string;
  items: StackItem[];
};

export type NowRow = {
  label: string;
  value: string;
  detail: string;
  href?: string;
};

export const profile = {
  name: "Sushil Thakare",
  firstName: "Sushil",
  lastName: "Thakare",
  role: "Software engineer",
  shortRole: "Third-year CS student",
  status: "Open to internships",
  location: "Pune, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  email: "sushil.thakare.work@gmail.com",
  github: "https://github.com/SushilThakare",
  linkedin: "https://linkedin.com/in/sushilthakare",
  statement: {
    lead: "Third-year CS student building in the JavaScript ecosystem.",
    emphasis:
      "I care about clean APIs, fast UIs, and shipping things that actually work.",
  },
  bio: [
    "I'm Sushil — a third-year Computer Science student who stumbled into web development and never looked back. I spend most of my time in the JavaScript ecosystem, building full-stack apps and learning everything I can about how the web works under the hood.",
    "When I'm not writing code, I'm reading about distributed systems, contributing to open source, or trying to design interfaces that feel genuinely good to use — not just functional.",
    "I'm currently looking for a software engineering internship where I can contribute real work, learn fast, and build things people actually use.",
  ],
  stats: [
    { value: "3rd", label: "year CS student" },
    { value: "2+", label: "years of building" },
    { value: "10+", label: "projects shipped" },
  ],
  nowRows: [
    {
      label: "Education",
      value: "Third-year Computer Science student",
      detail: "Building in the JavaScript ecosystem",
    },
    {
      label: "Focus",
      value: "Full-stack apps and interfaces",
      detail: "Clean APIs, fast UIs, and work that ships",
    },
    {
      label: "Learning",
      value: "Distributed systems and open source",
      detail: "And interfaces that feel genuinely good to use",
    },
    {
      label: "Looking for",
      value: "Software engineering internships",
      detail: "Pune, India · open to remote roles",
      href: "/#contact",
    },
  ] satisfies NowRow[],
  stackGroups: [
    {
      title: "Frontend & interface",
      blurb: "Fast, legible interfaces that hold up under real content.",
      items: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "Vite", icon: "vite" },
        { name: "Framer Motion", icon: "framer" },
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
      ],
    },
    {
      title: "Backend & APIs",
      blurb: "Server-rendered apps, REST routes, and agent tooling.",
      items: [
        { name: "Node.js", icon: "node" },
        { name: "Express", icon: "express" },
        { name: "Passport.js", icon: "passport" },
        { name: "EJS", icon: "ejs" },
        { name: "LangChain.js", icon: "langchain" },
        { name: "Prisma", icon: "prisma" },
        { name: "Drizzle", icon: "drizzle" },
        { name: "Hono", icon: "hono" },
      ],
    },
    {
      title: "Data & infrastructure",
      blurb: "Persistence, delivery, and the tools around the code.",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Docker", icon: "docker" },
        { name: "Google Cloud", icon: "gcloud" },
        { name: "Nginx", icon: "nginx" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
      ],
    },
  ] satisfies StackGroup[],
} as const;

export const contactCopy =
  "I'm actively looking for software engineering internships. If you're hiring or just want to talk about a project, my inbox is open.";
