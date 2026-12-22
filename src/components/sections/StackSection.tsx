import type { CSSProperties } from "react";
import { profile } from "../../data/profile";
import { brandColor } from "../../data/brandIcons";
import { BrandIcon } from "../Icons";

export default function StackSection() {
  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="stack-title" className="section-title">
            What I work with
          </h2>
          <p className="section-note">Tools, not a checklist</p>
        </div>

        <div className="stack__grid">
          {profile.stackGroups.map((group) => (
            <div key={group.title} className="stack__col">
              <h3 className="stack__title">{group.title}</h3>
              <p className="stack__blurb">{group.blurb}</p>
              <ul className="stack__items" aria-label={group.title}>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="stack-pill"
                    style={
                      {
                        "--brand": brandColor(item.icon),
                      } as CSSProperties
                    }
                  >
                    <BrandIcon icon={item.icon} />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
