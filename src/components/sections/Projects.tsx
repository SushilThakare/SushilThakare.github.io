import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../../data/projects";
import type { Project } from "../../data/projects";
import SectionLabel from "../ui/SectionLabel";

// ─── Icons ───────────────────────────────────────────────────────────────────

const ExternalLinkIcon = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const GithubIcon = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0"
  >
    <path d="M10 20.568c-3.429 1.157-6.286 0-8-3.568" />
    <path d="M10 22v-3.242c0-.598.184-1.118.48-1.588.204-.322.064-.78-.303-.88C7.134 15.452 5 14.107 5 9.645c0-1.16.38-2.25 1.048-3.2.166-.236.25-.354.27-.46.02-.108-.015-.247-.085-.527-.283-1.136-.264-2.343.16-3.43 0 0 .877-.287 2.874.96.456.285.684.428.885.46s.469-.035 1.005-.169A9.5 9.5 0 0 1 13.5 3a9.6 9.6 0 0 1 2.343.28c.536.134.805.2 1.006.169.2-.032.428-.175.884-.46 1.997-1.247 2.874-.96 2.874-.96.424 1.087.443 2.294.16 3.43-.07.28-.104.42-.084.526s.103.225.269.461c.668.95 1.048 2.04 1.048 3.2 0 4.462-2.134 5.807-5.177 6.643-.367.101-.507.559-.303.88.296.47.48.99.48 1.589V22" />
  </svg>
);

// ─── ProjectRow ───────────────────────────────────────────────────────────────

interface ProjectRowProps {
  project: Project;
  index: number;
  shouldReduce: boolean;
}

function ProjectRow({ project, index, shouldReduce }: ProjectRowProps) {
  const rowVariant = {
    hidden:  { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduce ? 0 : 0.35,
        ease: "easeOut" as const,
        delay: shouldReduce ? 0 : index * 0.07,
      },
    },
  };

  return (
    <motion.article
      variants={rowVariant}
      className="group grid grid-cols-1 md:grid-cols-[3rem_1fr] gap-4 md:gap-8 py-8 border-b border-[var(--color-border)] last:border-0"
    >
      {/* Index number */}
      <div className="hidden md:block">
        <span className="font-mono text-sm text-[var(--color-text-muted)] select-none tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        {/* Top row: title + year + links */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
              {project.title}
            </h3>
            <span className="font-mono text-xs text-[var(--color-text-muted)] select-none">
              {project.year}
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-3 shrink-0">
            {project.live && project.live !== "#" && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors duration-200 py-1"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLinkIcon />
                Live
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors duration-200 py-1"
              aria-label={`${project.title} on GitHub`}
            >
              <GithubIcon />
              Code
            </a>
          </div>
        </div>

        {/* Outcome — the one line that matters to recruiters */}
        <p className="text-sm font-medium text-[var(--color-text-secondary)] leading-relaxed">
          {project.outcome}
        </p>

        {/* Full description */}
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
          {project.description}
        </p>

        {/* Tech chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex px-2.5 py-0.5 rounded text-[11px] font-mono font-medium border border-[var(--color-border)] text-[var(--color-text-muted)] bg-[var(--color-surface)] select-none"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Projects section ─────────────────────────────────────────────────────────

export default function Projects() {
  const shouldReduce = useReducedMotion();

  const containerVariant = {
    hidden:   { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.07,
      },
    },
  };

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="flex flex-col gap-10">
        {/* Header */}
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div className="flex flex-col gap-3">
            <SectionLabel>projects</SectionLabel>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              Things I've built
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-[52ch] leading-relaxed text-sm">
              Each project solved a real problem and taught me something concrete.
            </p>
          </div>
          <a
            href="https://github.com/SushilThakare"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 shrink-0 mb-1"
          >
            All on GitHub →
          </a>
        </div>

        {/* Project list */}
        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col"
        >
          {projects.map((project, i) => (
            <ProjectRow
              key={project.title}
              project={project}
              index={i}
              shouldReduce={shouldReduce ?? false}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
