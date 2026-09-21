export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] py-8 mt-4">
      <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
        <span>
          © {year} Sushil Thakare. Built with React, TypeScript, and Tailwind.
        </span>
        <a
          href="https://github.com/SushilThakare"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--color-text-secondary)] transition-colors duration-200"
        >
          View source →
        </a>
      </div>
    </footer>
  );
}
