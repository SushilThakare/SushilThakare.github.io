import repotriage800 from "../assets/projects/repotriage-800.webp";
import repotriage1600 from "../assets/projects/repotriage-1600.webp";
import stayify800 from "../assets/projects/stayify-800.webp";
import stayify1600 from "../assets/projects/stayify-1600.webp";
import restful800 from "../assets/projects/restful-800.webp";
import restful1600 from "../assets/projects/restful-1600.webp";
import type { BrandKey } from "./brandIcons";

export type ProjectCover =
  | {
      type: "image";
      src: string;
      srcSet: string;
      alt: string;
      width: number;
      height: number;
    }
  | {
      type: "plate";
      title: string;
      code: string;
      note: string;
    };

export type ProjectSection = {
  heading: string;
  body: string[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  featured: boolean;
  role: string;
  outcome: string;
  cardSummary: string;
  stack: { name: string; icon: BrandKey }[];
  links: {
    github?: string;
    live?: string;
  };
  cover: ProjectCover;
  caseStudy: {
    overview: string[];
    flow?: string[];
    sections: ProjectSection[];
    footnote?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "repotriage",
    index: "01",
    title: "RepoTriage",
    year: "2026",
    kind: "AI agent / full-stack",
    featured: true,
    role: "Sole developer",
    outcome:
      "An autonomous LangChain agent that reads a GitHub repository like a new contributor would, fetches the README, checks open issues, and tells you exactly what to work on next.",
    cardSummary:
      "An agent that reads a repository, checks its open issues, and turns them into a prioritized next-task list.",
    stack: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Vite", icon: "vite" },
      { name: "LangChain.js", icon: "langchain" },
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
    ],
    links: {
      github: "https://github.com/SushilThakare/RepoTriage",
    },
    cover: {
      type: "image",
      src: repotriage1600,
      srcSet: `${repotriage800} 800w, ${repotriage1600} 1600w`,
      alt: "RepoTriage interface showing a repository URL field, analysis button, and previous runs",
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      overview: [
        "Paste in any public GitHub repository and RepoTriage's agent decides what to look at, fetches the README and open issues through the GitHub REST API, then synthesizes a project summary and a prioritized list of next tasks.",
        "It is built around a genuine multi-step LangGraph agent rather than a single LLM call. The UI surfaces the agent's own tool-call trace on every run, so the reasoning is visible instead of implied.",
      ],
      flow: [
        "POST /api/analyze",
        "LangGraph ReAct agent",
        "get_readme / get_issues",
        "GitHub REST API",
        "Summary + tool trace",
        "React UI",
      ],
      sections: [
        {
          heading: "An agent loop you can watch",
          body: [
            "The Express backend runs a LangGraph ReAct agent using GPT-4o-mini via OpenRouter. The agent independently invokes two tools — get_readme and get_issues — against the live GitHub REST API, deciding which to call and when.",
            "The tool-call sequence shown in the interface is generated from the agent's execution trajectory, result.messages, not a hardcoded pipeline. Every run returns both the analysis and the full trace.",
          ],
        },
        {
          heading: "From open issues to next tasks",
          body: [
            "The response is presented through three views: an interactive task checklist, a full written summary, and the raw JSON object. Checklist items are extracted from real open issues so they can be checked off as work progresses.",
            "Previous analyses are saved locally in run history and can be cleared in one click. A simulated demo mode lets visitors explore the interface without using API calls.",
          ],
        },
        {
          heading: "Failure modes are part of the interface",
          body: [
            "While the agent works, a status pipeline cycles through the stages of the run. Errors get a dedicated recovery view with troubleshooting tips, and requests have timeout handling.",
            "On the roadmap: schema-enforced structured agent output for more robust task extraction, richer contributor tools for pull requests and activity, and a live deployment.",
          ],
        },
      ],
    },
  },
  {
    slug: "stayify",
    index: "02",
    title: "Stayify",
    year: "2026",
    kind: "Full-stack web app",
    featured: false,
    role: "Sole developer",
    outcome:
      "A full-stack accommodation listing platform where users can browse, list, and manage stays.",
    cardSummary:
      "Browse, list, and manage stays with server-rendered views, accounts, and guest reviews.",
    stack: [
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
      { name: "EJS", icon: "ejs" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Passport.js", icon: "passport" },
    ],
    links: {
      github: "https://github.com/SushilThakare/Stayify",
    },
    cover: {
      type: "image",
      src: stayify1600,
      srcSet: `${stayify800} 800w, ${stayify1600} 1600w`,
      alt: "Stayify listings page with a grid of stay cards showing photos, locations, and nightly prices",
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      overview: [
        "Stayify is a full-stack accommodation platform built around one idea: anyone should be able to list a space, and anyone should be able to find one.",
        "The application uses a clean MVC structure with Express and EJS for server-rendered pages, MongoDB and Mongoose for data, and Passport.js for authentication.",
      ],
      flow: [
        "Express route",
        "Passport session",
        "Mongoose model",
        "EJS view",
        "Browser",
      ],
      sections: [
        {
          heading: "Listings, end to end",
          body: [
            "Users can browse all stays, open a detail page, and authenticated hosts can create, edit, and delete their own listings. Routes follow RESTful conventions, with method-override letting standard HTML forms send PUT and DELETE requests.",
            "The listing and review models are kept separate, so guest feedback stays attached to the right stay.",
          ],
        },
        {
          heading: "Authentication and sessions",
          body: [
            "Registration and login use Passport's local strategy with passport-local-mongoose and persistent sessions through express-session.",
            "Contextual success and error messages are delivered with connect-flash, so feedback appears exactly where an action happened.",
          ],
        },
        {
          heading: "Reviews in server-rendered views",
          body: [
            "Signed-in users can leave a review on any listing and delete their own reviews. EJS renders the feed and detail pages on the server, while Bootstrap 5 supplies a clean, mobile-friendly layout.",
            "The project is structured around separate listing, review, and user routes, with server-side validation and flash messages for errors.",
          ],
        },
      ],
    },
  },
  {
    slug: "restful-content-platform",
    index: "03",
    title: "RESTful Content Platform",
    year: "2026",
    kind: "Server-rendered CRUD app",
    featured: false,
    role: "Sole developer",
    outcome:
      "A server-rendered CRUD app for managing posts in a global feed, built to demonstrate clean REST API design with Express.",
    cardSummary:
      "A post feed built to make REST conventions concrete, from UUIDs to PATCH and DELETE from plain HTML forms.",
    stack: [
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
      { name: "EJS", icon: "ejs" },
      { name: "CSS3", icon: "css3" },
    ],
    links: {
      github: "https://github.com/SushilThakare/RESTful-Content-Platform",
    },
    cover: {
      type: "image",
      src: restful1600,
      srcSet: `${restful800} 800w, ${restful1600} 1600w`,
      alt: "RESTful Content Platform feed with example posts, edit and delete controls, and a warm neutral card layout",
      width: 1600,
      height: 1000,
    },
    caseStudy: {
      overview: [
        "A dynamic server-side rendered application for creating, reading, updating, and deleting posts in a global feed. It was built to put REST architectural patterns into practice with Node.js and Express.",
        "Posts get cryptographically unique IDs through UUID, and every view is rendered with EJS from the server.",
      ],
      flow: [
        "HTML form",
        "method-override",
        "Express route",
        "UUID post store",
        "EJS re-render",
      ],
      sections: [
        {
          heading: "A predictable set of REST routes",
          body: [
            "The feed supports the full CRUD loop with standard HTTP verbs: GET and POST for the collection, plus GET, PATCH, and DELETE for an individual post. UUIDs prevent ID collisions as posts are created.",
            "Updates and deletes use immutable array operations such as filter and map rather than mutating state in place.",
          ],
        },
        {
          heading: "REST verbs from plain HTML forms",
          body: [
            "HTML forms only speak GET and POST, so method-override middleware translates form submissions into PATCH and DELETE requests. express.urlencoded parses the incoming form data before it reaches the route handler.",
            "That small piece of middleware makes the server-rendered forms line up with the same REST conventions an API client would use.",
          ],
        },
        {
          heading: "Small, legible EJS views",
          body: [
            "Four EJS templates cover the feed, new post form, single post view, and edit form. A custom responsive stylesheet lays out posts as readable cards.",
            "Posts currently live in server memory. A persistent database and user authentication are the next improvements listed in the repository.",
          ],
        },
      ],
    },
  },
  {
    slug: "coreflux",
    index: "04",
    title: "CoreFlux",
    year: "2024",
    kind: "Fitness tracking app",
    featured: false,
    role: "Sole developer",
    outcome:
      "Workout tracking app with progressive overload analytics and session history.",
    cardSummary:
      "A mobile-first fitness tracker that turns logged sets and reps into strength trends and personal records.",
    stack: [
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Drizzle", icon: "drizzle" },
      { name: "Hono", icon: "hono" },
    ],
    links: {},
    cover: {
      type: "plate",
      title: "CoreFlux",
      code: "CF / 2024",
      note: "Progressive overload, logged.",
    },
    caseStudy: {
      overview: [
        "CoreFlux is a workout tracking app with progressive overload analytics and session history. Users log sets and reps, and the app turns that history into strength trends over time.",
        "It was designed and shipped as a mobile-first fitness tracker, with a serverless backend and edge-cached API responses.",
      ],
      sections: [
        {
          heading: "Logging that adds up",
          body: [
            "Each session records sets and reps in a form built for quick entry on a phone. Over time, the app surfaces personal records and week-on-week volume deltas so progress is visible without a spreadsheet.",
            "The interface is built around strength trends: the useful signal is not one workout, but how the numbers move across sessions.",
          ],
        },
        {
          heading: "Mobile-first by default",
          body: [
            "The tracker is designed for use mid-workout, so the interface stays focused on the next set and the session history behind it.",
            "The stack combines Next.js and TypeScript on the front end with Tailwind CSS for styling, Drizzle for the data layer, and Hono on the serverless API.",
          ],
        },
        {
          heading: "A note on the source",
          body: [
            "CoreFlux was built as a solo project. The original repository link is no longer public, so this page documents the work without a code link.",
          ],
        },
      ],
      footnote: "Case study only · repository not public",
    },
  },
];

export const featuredProject =
  projects.find((project) => project.featured) ?? projects[0];

export const secondaryProjects = projects.filter(
  (project) => !project.featured,
);

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) return projects[0];
  return projects[(currentIndex + 1) % projects.length];
}
