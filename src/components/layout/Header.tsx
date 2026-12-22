import { Link, useLocation } from "react-router-dom";
import { profile } from "../../data/profile";

const navItems = [
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Stack", hash: "#stack" },
  { label: "Contact", hash: "#contact" },
];

export default function Header() {
  const { pathname } = useLocation();
  const onWork = pathname.startsWith("/work/");

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="Sushil Thakare — home">
          {profile.name}
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={`/${item.hash}`}
              className={
                item.label === "Work" && onWork ? "is-active" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/#contact" className="site-header__status">
          <span className="status-dot" aria-hidden="true" />
          {profile.status}
        </Link>
      </div>
    </header>
  );
}
