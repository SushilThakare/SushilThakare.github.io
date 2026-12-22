import { motion, useReducedMotion } from "framer-motion";

type SplitRiseProps = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  by?: "char" | "word";
  variant?: "rise" | "drop";
  ariaHidden?: boolean;
};

export default function SplitRise({
  text,
  className,
  delay = 0,
  stagger = 0.03,
  by = "char",
  variant = "rise",
  ariaHidden = true,
}: SplitRiseProps) {
  const reduce = useReducedMotion();
  const units = by === "word" ? text.split(" ") : Array.from(text);

  const hidden =
    variant === "drop"
      ? { opacity: 0, y: "-0.5em", rotate: -7, filter: "blur(8px)" }
      : { opacity: 0, y: "0.3em", rotate: 0, filter: "blur(8px)" };
  const shown = { opacity: 1, y: 0, rotate: 0, filter: "blur(0px)" };

  return (
    <span className={className} aria-hidden={ariaHidden || undefined}>
      {units.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          className="split-unit"
          initial={reduce ? false : hidden}
          animate={shown}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: variant === "drop" ? 0.95 : 1.05,
                  delay: delay + i * stagger,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
        >
          {by === "word" ? (
            <>
              {unit}
              {i < units.length - 1 ? "\u00A0" : ""}
            </>
          ) : unit === " " ? (
            "\u00A0"
          ) : (
            unit
          )}
        </motion.span>
      ))}
    </span>
  );
}
