interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A quiet, consistent section label. Not all-caps, not tracked out —
 * just a small monospace tag with the accent left-border.
 */
export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-xs text-[var(--color-accent)] select-none ${className}`}
    >
      <span className="block w-3 h-px bg-[var(--color-accent)]" aria-hidden="true" />
      {children}
    </span>
  );
}
