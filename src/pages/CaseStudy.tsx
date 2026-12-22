import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getNextProject, getProject } from "../data/projects";
import { usePageTitle } from "../hooks/usePageTitle";
import SplitRise from "../components/motion/SplitRise";
import ProjectCover from "../components/ProjectCover";
import ContactSection from "../components/layout/ContactSection";
import Footer from "../components/layout/Footer";
import { GitHubIcon } from "../components/Icons";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProject(slug);
  usePageTitle(
    project
      ? `${project.title} — Sushil Thakare`
      : "Page not found — Sushil Thakare",
  );

  if (!project) {
    return <NotFound />;
  }

  const next = getNextProject(project.slug);
  const { caseStudy, links } = project;

  return (
    <>
      <main id="main" tabIndex={-1}>
        <article className="case">
          <header className="case-hero">
            <div className="wrap">
              <Link to="/#work" className="case-back">
                <ArrowLeft aria-hidden="true" />
                All work
              </Link>

              <h1
                className="case-title"
                aria-label={project.title}
              >
                <SplitRise
                  text={project.title}
                  by="word"
                  delay={0.08}
                  stagger={0.08}
                />
              </h1>

              <p className="case-deck">{project.outcome}</p>

              <dl className="case-meta">
                <div className="case-meta__cell">
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div className="case-meta__cell">
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div className="case-meta__cell">
                  <dt>Type</dt>
                  <dd>{project.kind}</dd>
                </div>
                <div className="case-meta__cell">
                  <dt>Stack</dt>
                  <dd>{project.stack.map((item) => item.name).join(" · ")}</dd>
                </div>
              </dl>

              <div className="case-cover">
                <ProjectCover
                  cover={project.cover}
                  sizes="(min-width: 1280px) 1200px, calc(100vw - 40px)"
                  priority
                />
              </div>
            </div>
          </header>

          <div className="wrap case-body">
            <section className="case-block case-overview" aria-label="Overview">
              <p className="case-label">Overview</p>
              <div className="case-overview__text">
                {caseStudy.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </section>

            {caseStudy.flow ? (
              <section className="case-block case-flow" aria-label="How it works">
                <p className="case-label">How it works</p>
                <ol className="flow">
                  {caseStudy.flow.map((step, index) => (
                    <li key={step} className="flow__item">
                      <span className="flow__step">
                        <span className="flow__num" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {step}
                      </span>
                      {index < caseStudy.flow!.length - 1 ? (
                        <span className="flow__sep" aria-hidden="true">
                          →
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {caseStudy.sections.map((section, index) => (
              <section key={section.heading} className="case-block case-section">
                <p className="case-label">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>Build note</span>
                </p>
                <div>
                  <h2 className="case-section__title">{section.heading}</h2>
                  <div className="case-section__body">
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </section>
            ))}

            <div className="case-links">
              {links.github ? (
                <a
                  className="pill pill--solid"
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon className="pill__icon" />
                  View source on GitHub
                  <ArrowUpRight className="pill__icon" aria-hidden="true" />
                </a>
              ) : null}
              {links.live ? (
                <a
                  className="pill pill--ghost"
                  href={links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live site
                  <ArrowUpRight className="pill__icon" aria-hidden="true" />
                </a>
              ) : null}
              {caseStudy.footnote ? (
                <p className="case-footnote">{caseStudy.footnote}</p>
              ) : null}
            </div>

            <nav className="case-next" aria-label="Next project">
              <p className="case-label">Next project</p>
              <Link to={`/work/${next.slug}`} className="case-next__link">
                <span>{next.title}</span>
                <span className="arrow-badge arrow-badge--lg" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </Link>
            </nav>
          </div>
        </article>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
