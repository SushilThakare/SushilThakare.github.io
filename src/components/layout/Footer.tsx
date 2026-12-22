import { ArrowUp } from "lucide-react";

export default function Footer() {
  const backToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p className="site-footer__copy">
          © {new Date().getFullYear()} Sushil Thakare
        </p>
        <p className="site-footer__credit">
          Built with React, TypeScript &amp; Tailwind CSS
        </p>
        <button type="button" className="footer-top" onClick={backToTop}>
          Back to top
          <ArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
