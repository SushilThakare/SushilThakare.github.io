import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "./lib/utils";
import { useActiveSection } from "./hooks/useActiveSection";

import Hero      from "./components/sections/Hero";
import About     from "./components/sections/About";
import Skills    from "./components/sections/Skills";
import Projects  from "./components/sections/Projects";
import Contact   from "./components/sections/Experience"; // repurposed as Contact
import Navbar    from "./components/layout/Navbar";
import Footer    from "./components/sections/Footer";

const SECTION_IDS = ["home", "about", "skills", "projects", "contact"];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--color-base)", color: "var(--color-text-primary)" }}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[100]"
        style={{
          scaleX,
          backgroundColor: "var(--color-accent)",
        }}
        aria-hidden="true"
      />

      {/* Sticky header */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "border-b border-[var(--color-border)] backdrop-blur-md"
            : "border-b border-transparent"
        )}
        style={
          scrolled
            ? { backgroundColor: "rgba(8,12,16,0.85)" }
            : { backgroundColor: "transparent" }
        }
      >
        <div className="mx-auto max-w-5xl flex h-14 items-center justify-between px-6">
          {/* Logo / name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("home")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="font-semibold text-sm tracking-tight transition-colors duration-200"
            style={{ color: "var(--color-text-primary)" }}
          >
            Sushil Thakare
          </a>

          <Navbar activeSection={activeSection} />
        </div>
      </header>

      {/* Main content */}
      <main
        aria-label="Portfolio content"
        className="mx-auto max-w-5xl px-6"
      >
        <Hero />
        {/* Thin divider between sections */}
        <hr className="border-[var(--color-border-subtle)]" />
        <About />
        <hr className="border-[var(--color-border-subtle)]" />
        <Skills />
        <hr className="border-[var(--color-border-subtle)]" />
        <Projects />
        <hr className="border-[var(--color-border-subtle)]" />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
