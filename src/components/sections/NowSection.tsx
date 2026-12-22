import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

export default function NowSection() {
  return (
    <section id="now" className="section now" aria-labelledby="now-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="now-title" className="section-title">
            Right now
          </h2>
          <p className="section-note">Pune, India · IST</p>
        </div>

        <div className="now__list">
          {profile.nowRows.map((row, i) => {
            const cells = (
              <>
                <span className="now__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="now__label">{row.label}</span>
                <span className="now__value">{row.value}</span>
                <span className="now__detail">{row.detail}</span>
                {row.href ? (
                  <span className="arrow-badge now__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                ) : (
                  <span className="now__arrow-empty" aria-hidden="true" />
                )}
              </>
            );

            return row.href ? (
              <Link
                key={row.label}
                to={row.href}
                className="now__row now__row--link"
              >
                {cells}
              </Link>
            ) : (
              <div key={row.label} className="now__row">
                {cells}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
