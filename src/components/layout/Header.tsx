import { Link, useLocation } from "react-router-dom";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Header() {
  const { pathname } = useLocation();
  const onWork = pathname.startsWith("/work/");
  const scrolledSection = useActiveSection(SECTION_IDS);
  const activeSection = onWork ? "work" : scrolledSection;

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link
          to="/"
          className="site-header__brand"
          aria-label="Sushil Thakare — home"
        >
          {profile.name}
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="site-header__link-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link to="/#contact" className="site-header__status">
          <span className="status-dot" aria-hidden="true" />
          Available for work
        </Link>
      </div>
    </header>
  );
}
