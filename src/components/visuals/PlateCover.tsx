type PlateCoverProps = {
  title: string;
  code: string;
  note: string;
  large?: boolean;
};

/**
 * Authored typographic cover for projects without a public screenshot.
 * Uses layered contour rings and a container-relative wordmark.
 */
export default function PlateCover({
  title,
  code,
  note,
  large = false,
}: PlateCoverProps) {
  return (
    <div
      className={`plate${large ? " plate--large" : ""}`}
      role="img"
      aria-label={`Typographic cover for ${title}: ${note}`}
    >
      <div className="plate__top" aria-hidden="true">
        <span>{code}</span>
        <span>Workout tracker</span>
      </div>
      <div className="plate__word" aria-hidden="true">
        {title}
      </div>
      <div className="plate__bottom" aria-hidden="true">
        <span>{note}</span>
        <span className="plate__mark">CF</span>
      </div>
    </div>
  );
}
