import { motion, useReducedMotion as framerReducedMotion } from "framer-motion";

// ─── Icons ──────────────────────────────────────────────────────────────────

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M10 20.568c-3.429 1.157-6.286 0-8-3.568" />
    <path d="M10 22v-3.242c0-.598.184-1.118.48-1.588.204-.322.064-.78-.303-.88C7.134 15.452 5 14.107 5 9.645c0-1.16.38-2.25 1.048-3.2.166-.236.25-.354.27-.46.02-.108-.015-.247-.085-.527-.283-1.136-.264-2.343.16-3.43 0 0 .877-.287 2.874.96.456.285.684.428.885.46s.469-.035 1.005-.169A9.5 9.5 0 0 1 13.5 3a9.6 9.6 0 0 1 2.343.28c.536.134.805.2 1.006.169.2-.032.428-.175.884-.46 1.997-1.247 2.874-.96 2.874-.96.424 1.087.443 2.294.16 3.43-.07.28-.104.42-.084.526s.103.225.269.461c.668.95 1.048 2.04 1.048 3.2 0 4.462-2.134 5.807-5.177 6.643-.367.101-.507.559-.303.88.296.47.48.99.48 1.589V22" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4.5 9.5H4c-.943 0-1.414 0-1.707.293S2 10.557 2 11.5V20c0 .943 0 1.414.293 1.707S3.057 22 4 22h.5c.943 0 1.414 0 1.707-.293S6.5 20.943 6.5 20v-8.5c0-.943 0-1.414-.293-1.707S5.443 9.5 4.5 9.5m2-5.25a2.25 2.25 0 1 1-4.5 0a2.25 2.25 0 0 1 4.5 0m5.826 5.25H11.5c-.943 0-1.414 0-1.707.293S9.5 10.557 9.5 11.5V20c0 .943 0 1.414.293 1.707S10.557 22 11.5 22h.5c.943 0 1.414 0 1.707-.293S14 20.943 14 20v-3.5c0-1.657.528-3 2.088-3c.78 0 1.412.672 1.412 1.5v4.5c0 .943 0 1.414.293 1.707s.764.293 1.707.293h.499c.942 0 1.414 0 1.707-.293c.292-.293.293-.764.293-1.706L22 14c0-2.486-2.364-4.5-4.703-4.5-1.332 0-2.52.652-3.297 1.673 0-.63 0-.945-.137-1.179a1 1 0 0 0-.358-.358c-.234-.137-.549-.137-1.179-.137" />
  </svg>
);

const ResumeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M5.975 16.987V6.532c0-1.345.057-2.906 1.065-3.8C7.866 2 9.034 2 10.14 2h7.31c1.027 0 2.092.018 3.012.47q.112.055.213.115C22.042 3.388 22 5.302 22 6.885v10.532c0 1.041-.048 2.111-.48 3.059-.414.907-.98 1.314-2.024 1.506M5.975 16.987h8.83c.413 0 .785.253.93.638.126.337.23.627.323.9.323.958.607 1.969 1.287 2.717.409.45.838.678 1.41.74m-12.78-4.995H2.969c-.553 0-1.011.447-.966.997.047.576.15 1.078.34 1.615.336.95.92 1.911 1.88 2.225.354.115.746.153 1.251.158h13.28m.742 0a4 4 0 0 1-.742 0m.742 0h-.742M10.469 7h7m-7 4h3.5" />
  </svg>
);

const EmailIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m2 6 6.913 3.917c2.549 1.444 3.625 1.444 6.174 0L22 6" />
    <path d="M2.016 13.476c.065 3.065.098 4.598 1.229 5.733 1.131 1.136 2.705 1.175 5.854 1.254 1.94.05 3.862.05 5.802 0 3.149-.079 4.723-.118 5.854-1.254 1.131-1.135 1.164-2.668 1.23-5.733.02-.986.02-1.966 0-2.952-.066-3.065-.099-4.598-1.23-5.733-1.131-1.136-2.705-1.175-5.854-1.254a115 115 0 0 0-5.802 0c-3.149.079-4.723.118-5.854 1.254-1.131 1.135-1.164 2.668-1.23 5.733a69 69 0 0 0 0 2.952" />
  </svg>
);

const iconMap = {
  github:   GithubIcon,
  linkedin: LinkedinIcon,
  resume:   ResumeIcon,
  email:    EmailIcon,
} as const;

export interface SocialLink {
  label: string;
  href: string;
  iconName: keyof typeof iconMap;
}

// ─── Props ───────────────────────────────────────────────────────────────────

interface HeroProps {
  statusText?:  string;
  isAvailable?: boolean;
  name?:        string;
  role?:        string;
  subheading?:  string;
  socialLinks?: SocialLink[];
  nextSectionId?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function Hero({
  statusText  = "Open to internships",
  isAvailable = true,
  name        = "Sushil",
  role        = "software engineer",
  subheading  = "Third-year CS student building in the JavaScript ecosystem. I care about clean APIs, fast UIs, and shipping things that actually work.",
  socialLinks = [
    { label: "GitHub",   href: "https://github.com/SushilThakare",                  iconName: "github"   },
    { label: "LinkedIn", href: "https://linkedin.com/in/sushilthakare",             iconName: "linkedin" },
    { label: "Resume",   href: "https://read.cv/sushilthakare",                     iconName: "resume"   },
    { label: "Email",    href: "mailto:sushil.thakare.work@gmail.com",              iconName: "email"    },
  ],
  nextSectionId = "projects",
}: HeroProps) {
  // Framer Motion's own hook — collapses transitions when reduced motion is on
  const shouldReduce = framerReducedMotion();

  const containerVariants = {
    hidden:   { opacity: 0 },
    visible:  {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.08,
        delayChildren:   shouldReduce ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: shouldReduce ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduce ? 0 : 0.38, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="min-h-[65vh] flex flex-col justify-center py-16 md:py-24"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-7 items-start"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants}>
          <div className="flex w-fit items-center gap-2.5 py-1.5 pl-3 pr-4 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]">
            <span className="relative flex size-2.5" aria-hidden="true">
              {isAvailable && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              )}
              <span className={`relative inline-flex size-full rounded-full ${isAvailable ? "bg-emerald-400" : "bg-[var(--color-text-muted)]"}`} />
            </span>
            <span className="text-xs font-medium text-[var(--color-text-secondary)] tracking-wide select-none">
              {statusText}
            </span>
          </div>
        </motion.div>

        {/* Name + role */}
        <motion.div variants={itemVariants}>
          <h1 className="text-[clamp(2.4rem,6.5vw,4rem)] font-bold leading-[1.08] tracking-tight text-[var(--color-text-primary)]">
            Hi, I'm {name}.<br />
            <span className="text-[var(--color-accent)]">{role}</span>.
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.div variants={itemVariants}>
          <p className="max-w-[52ch] leading-relaxed text-[var(--color-text-secondary)] text-base md:text-lg">
            {subheading}
          </p>
        </motion.div>

        {/* Keyboard CTA row */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center gap-5 pt-2"
        >
          {/* Social keys */}
          <div className="keyboard-board">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.iconName];
              return (
                <div key={link.label} className="key-position">
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="key-3d"
                  >
                    {Icon && <Icon className="size-5 sm:size-6" />}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Explore CTA key */}
          <div className="key-position">
            <a
              href={`#${nextSectionId}`}
              className="key-3d key-cta"
              onClick={(e) => {
                const target = document.getElementById(nextSectionId);
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              <span className="key-cta-label">explore</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
