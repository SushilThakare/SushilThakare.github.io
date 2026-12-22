import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { GitHubIcon } from "../Icons";
import RidgeLineCanvas from "../visuals/RidgeLineCanvas";

const ROTATING_LINES = [
  "Backend engineer building reliable APIs.",
  "Full-stack engineer building thoughtful products.",
] as const;

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleIndex = reducedMotion ? 0 : activeIndex;

  useEffect(() => {
    if (reducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % ROTATING_LINES.length);
    }, 3600);

    return () => window.clearInterval(intervalId);
  }, [reducedMotion]);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <RidgeLineCanvas className="hero__canvas" />

      <div className="wrap hero__inner">
        <h1 id="hero-title" className="hero__name">
          <span className="hero__line">Sushil</span>{" "}
          <span className="hero__line hero__line--indent">Thakare</span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__meta">
            <div className="hero__intro">
              <h2 className="hero__discipline">
                <span className="sr-only">
                  Backend and full-stack engineer building reliable software.
                </span>
                <span className="hero__rotator" aria-hidden="true">
                  {ROTATING_LINES.map((line, index) => (
                    <span
                      key={line}
                      className="hero__rotator-line"
                      data-active={index === visibleIndex ? "true" : "false"}
                    >
                      {line}
                    </span>
                  ))}
                </span>
              </h2>

              <p className="hero__positioning">
                I&apos;m Sushil — a third-year Computer Science student building
                in the JavaScript ecosystem. I care about clean APIs, fast
                interfaces, and shipping things that actually work.
              </p>
            </div>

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
            <span className="hero__talk-circle" aria-hidden="true">
              <ArrowUpRight />
            </span>
            <span className="hero__talk-text">
              <span className="hero__talk-label">{profile.status}</span>
              <span className="hero__talk-action">Let&apos;s talk</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
