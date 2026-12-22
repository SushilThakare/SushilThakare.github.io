import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/profile";

export default function AboutStatement() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const [shown, setShown] = useState<boolean>(
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (shown) return;
    const node = statementRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap">
        <p
          ref={statementRef}
          className={`statement__text${shown ? " is-shown" : ""}`}
        >
          <span>{profile.statement.lead}</span>{" "}
          <span className="statement__emph">{profile.statement.emphasis}</span>
        </p>

        <div className="about__grid">
          <div className="about__copy">
            <h2 id="about-title" className="about__heading">
              I build things for the web.
            </h2>
            <div className="about__body">
              {profile.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <ul className="about__stats" aria-label="At a glance">
            {profile.stats.map((stat) => (
              <li key={stat.label} className="about__stat">
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
