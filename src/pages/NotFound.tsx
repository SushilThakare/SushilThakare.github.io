import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle";
import Footer from "../components/layout/Footer";

export default function NotFound() {
  usePageTitle("Page not found — Sushil Thakare");

  return (
    <>
      <main id="main" tabIndex={-1}>
        <section className="notfound" aria-labelledby="notfound-title">
          <div className="wrap notfound__inner">
            <p className="notfound__code">404 · Not in the index</p>
            <h1 id="notfound-title" className="notfound__title">
              This page isn&apos;t in the index.
            </h1>
            <p className="notfound__body">
              The address may have changed, or the project doesn&apos;t exist.
              Head back to the work and pick up from there.
            </p>
            <div className="notfound__actions">
              <Link to="/" className="pill pill--solid">
                <ArrowLeft className="pill__icon" aria-hidden="true" />
                Back to home
              </Link>
              <Link to="/#work" className="pill pill--ghost">
                See all work
                <ArrowUpRight className="pill__icon" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
