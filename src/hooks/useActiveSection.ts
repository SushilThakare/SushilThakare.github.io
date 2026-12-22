import { useEffect, useState } from "react";

/**
 * Scroll-spy for the single-page nav. Pass a module-level (stable) array of
 * section ids. Section ids that are not on the page yet are ignored, so nav
 * items can be rolled out ahead of their sections.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const onScreen = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (onScreen.length > 0) {
          setActiveSection(onScreen[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.45) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionIds]);

  return activeSection;
}
