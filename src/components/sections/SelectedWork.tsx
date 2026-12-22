import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  featuredProject,
  projects,
  secondaryProjects,
} from "../../data/projects";
import ProjectCover from "../ProjectCover";

function Tags({ items }: { items: { name: string }[] }) {
  return (
    <ul className="tag-row" aria-label="Tech stack">
      {items.map((item) => (
        <li key={item.name}>{item.name}</li>
      ))}
    </ul>
  );
}

export default function SelectedWork() {
  const firstYear = projects[projects.length - 1]?.year;
  const lastYear = projects[0]?.year;

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="work-title" className="section-title">
            Selected work
          </h2>
          <p className="section-note">
            {String(projects.length).padStart(2, "0")} projects · {firstYear}—
            {lastYear}
          </p>
        </div>

        <article className="featured">
          <div className="featured__media project-media">
            <ProjectCover
              cover={featuredProject.cover}
              sizes="(min-width: 1280px) 1200px, calc(100vw - 40px)"
              priority
            />
          </div>

          <div className="featured__body">
            <div className="featured__head">
              <div>
                <p className="project-meta">
                  <span>{featuredProject.index}</span>
                  <span>{featuredProject.kind}</span>
                  <span>{featuredProject.year}</span>
                </p>
                <h3 className="featured__title">
                  <Link
                    to={`/work/${featuredProject.slug}`}
                    className="featured__link"
                  >
                    {featuredProject.title}
                  </Link>
                </h3>
              </div>
              <span className="arrow-badge arrow-badge--lg" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </div>

            <div className="featured__info">
              <p className="featured__outcome">{featuredProject.outcome}</p>
              <Tags items={featuredProject.stack} />
            </div>
          </div>
        </article>

        <div className="work-grid">
          {secondaryProjects.map((project) => (
            <article key={project.slug} className="project-card">
              <div className="project-card__media project-media">
                <ProjectCover
                  cover={project.cover}
                  sizes="(min-width: 861px) 33vw, calc(100vw - 40px)"
                />
              </div>

              <div className="project-card__top">
                <span className="project-card__index">
                  {project.index} / {project.year}
                </span>
                <span className="arrow-badge" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </div>

              <h3 className="project-card__title">
                <Link
                  to={`/work/${project.slug}`}
                  className="project-card__link"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="project-card__summary">{project.cardSummary}</p>
              <Tags items={project.stack} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
