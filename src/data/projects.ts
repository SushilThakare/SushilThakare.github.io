export interface Project {
  title: string;
  year: string;
  /** One-sentence outcome a recruiter can scan in 3 seconds */
  outcome: string;
  /** Longer description for context */
  description: string;
  /** Tech used — shown as chips */
  tech: string[];
  github: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: "Stayify",
    year: "2024",
    outcome: "Full-stack hotel booking platform with real-time availability and secure payments.",
    description:
      "Built a complete booking experience from scratch — search and filter listings, user authentication, booking management, and Stripe-powered checkout. Designed the database schema and REST API, then wired it to a React frontend with optimistic UI updates.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Stripe"],
    github: "https://github.com/SushilThakare/stayify",
    live: "#",
  },
  {
    title: "CoreFlux",
    year: "2024",
    outcome: "Workout tracking app with progressive overload analytics and session history.",
    description:
      "Designed and shipped a mobile-first fitness tracker that visualises strength trends over time. Users log sets and reps, and the app surfaces personal records and week-on-week volume deltas. Implemented with a serverless backend and edge-cached API responses.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle", "Hono"],
    github: "https://github.com/SushilThakare/coreflux",
    live: "#",
  },
];
