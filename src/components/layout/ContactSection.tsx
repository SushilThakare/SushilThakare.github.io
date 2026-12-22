import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";
import { contactCopy, profile } from "../../data/profile";
import { useLocalTime } from "../../hooks/useLocalTime";
import SplitRise from "../motion/SplitRise";
import DotLatticeCanvas from "../visuals/DotLatticeCanvas";
import { GitHubIcon, LinkedInIcon } from "../Icons";

export default function ContactSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const timerRef = useRef<number | null>(null);
  const time = useLocalTime();

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = profile.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        // Clipboard access was blocked; leave ok as false.
      }
      field.remove();
    }

    setCopyState(ok ? "copied" : "failed");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact__canvas" aria-hidden="true">
        <DotLatticeCanvas />
      </div>

      <div className="wrap contact__inner">
        <h2 id="contact-title" className="contact__hello" aria-label="Let's talk.">
          <SplitRise
            text="Let's talk."
            variant="drop"
            delay={0.08}
            stagger={0.055}
          />
        </h2>

        <div className="contact__grid">
          <div className="contact__main">
            <p className="contact__lead">{contactCopy}</p>

            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight aria-hidden="true" />
            </a>

            <div className="contact__actions">
              <button
                type="button"
                className={`pill pill--solid${
                  copyState === "copied"
                    ? " is-copied"
                    : copyState === "failed"
                      ? " is-failed"
                      : ""
                }`}
                onClick={copyEmail}
              >
                {copyState === "copied" ? (
                  <Check className="pill__icon" aria-hidden="true" />
                ) : (
                  <Copy className="pill__icon" aria-hidden="true" />
                )}
                {copyState === "copied"
                  ? "Copied"
                  : copyState === "failed"
                    ? "Copy failed"
                    : "Copy email"}
              </button>

              <a
                className="pill pill--ghost"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon className="pill__icon" />
                GitHub
              </a>

              <a
                className="pill pill--ghost"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon className="pill__icon" />
                LinkedIn
              </a>
            </div>

            <span className="sr-only" role="status" aria-live="polite">
              {copyState === "copied"
                ? "Email address copied to clipboard"
                : copyState === "failed"
                  ? "Couldn't copy automatically. Select the email address above instead."
                  : ""}
            </span>
          </div>

          <dl className="contact__aside">
            <div className="contact__fact">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="contact__fact">
              <dt>Local time</dt>
              <dd>
                <time>{time}</time> {profile.timezoneLabel}
              </dd>
            </div>
            <div className="contact__fact">
              <dt>Status</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" />
                {profile.status}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
