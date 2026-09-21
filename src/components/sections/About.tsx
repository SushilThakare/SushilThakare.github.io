import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "../ui/SectionLabel";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "3rd",   label: "year CS student" },
  { value: "2+",    label: "years of building" },
  { value: "10+",   label: "projects shipped" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function About() {
  const shouldReduce = useReducedMotion();

  const sectionVariant = {
    hidden:  { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: shouldReduce ? 0 : 0.4, ease: "easeOut" as const },
    },
  };

  return (
    <section id="about" className="py-16 md:py-24">
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="flex flex-col gap-10"
      >
        <SectionLabel>about</SectionLabel>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Left: bio */}
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[var(--color-text-primary)]">
              I build things for the web.
            </h2>
            <div className="flex flex-col gap-4 text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                I'm Sushil — a third-year Computer Science student who stumbled into web development
                and never looked back. I spend most of my time in the JavaScript ecosystem, building
                full-stack apps and learning everything I can about how the web works under the hood.
              </p>
              <p>
                When I'm not writing code, I'm reading about distributed systems, contributing to
                open source, or trying to design interfaces that feel genuinely good to use — not
                just functional.
              </p>
              <p>
                I'm currently looking for a software engineering internship where I can contribute
                real work, learn fast, and build things people actually use.
              </p>
            </div>
          </div>

          {/* Right: stat column */}
          <div className="flex flex-col justify-center gap-6">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex items-baseline gap-3 border-b border-[var(--color-border)] pb-5 last:border-0 last:pb-0"
              >
                <span className="text-4xl font-bold text-[var(--color-accent)] tabular-nums leading-none">
                  {value}
                </span>
                <span className="text-sm text-[var(--color-text-secondary)]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
