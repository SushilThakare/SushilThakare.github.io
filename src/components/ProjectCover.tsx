import type { ProjectCover as Cover } from "../data/projects";
import PlateCover from "./visuals/PlateCover";

type Props = {
  cover: Cover;
  sizes: string;
  priority?: boolean;
};

export default function ProjectCover({ cover, sizes, priority = false }: Props) {
  if (cover.type === "plate") {
    return (
      <PlateCover
        title={cover.title}
        code={cover.code}
        note={cover.note}
        large={priority}
      />
    );
  }

  return (
    <img
      src={cover.src}
      srcSet={cover.srcSet}
      sizes={sizes}
      width={cover.width}
      height={cover.height}
      alt={cover.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
