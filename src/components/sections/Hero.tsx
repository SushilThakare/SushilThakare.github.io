import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import SplitRise from "../motion/SplitRise";
import ContourCanvas from "../visuals/ContourCanvas";
import { GitHubIcon } from "../Icons";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__canvas" aria-hidden="true">
        <ContourCanvas />
      </div>

      <div className="wrap hero__inner">
        <h1 id="hero-title" className="hero__name" aria-label={profile.name}>
          <span className="hero__line">
            <SplitRise text={profile.firstName} delay={0.12} stagger={0.055} />
          </span>{" "}
          <span className="hero__line hero__line--indent">
            <SplitRise text={profile.lastName} delay={0.32} stagger={0.055} />
          </span>
        </h1>

        <motion.div
          className="hero__bottom"
          initial={reduce ? false : { opacity: 1, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="hero__meta">
            <p className="hero__role">
              <span>{profile.role}</span>
              <span className="hero__sep" aria-hidden="true" />
              <span>{profile.shortRole}</span>
            </p>
            <div className="hero__actions">
              <Link to="/#work" className="pill pill--solid">
                See the work
                <ArrowDown className="pill__icon" aria-hidden="true" />
              </Link>
              <a
                className="pill pill--ghost"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon className="pill__icon" />
                GitHub
              </a>
            </div>
          </div>

          <a className="hero__talk" href={`mailto:${profile.email}`}>
            <span className="hero__talk-label">
              <span className="status-dot" aria-hidden="true" />
              {profile.status}
            </span>
            <span className="hero__talk-action">
              Let&apos;s talk
              <ArrowUpRight aria-hidden="true" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
