"use client";

import { useEffect, useState } from "react";
import { ESSAY_SECTIONS } from "./sections";
import styles from "./task.module.css";

function activeSectionId(): string {
  const marker = window.innerHeight * 0.28;
  let current = ESSAY_SECTIONS[0]?.id ?? "";
  for (const section of ESSAY_SECTIONS) {
    const el = document.getElementById(section.id);
    if (!el) continue;
    if (el.getBoundingClientRect().top - marker <= 0) current = section.id;
  }
  return current;
}

/** 0–1 progress through the active section (reading marker → next section). */
function sectionProgress(activeId: string): number {
  const marker = window.innerHeight * 0.28;
  const index = ESSAY_SECTIONS.findIndex((s) => s.id === activeId);
  if (index < 0) return 0;

  const el = document.getElementById(activeId);
  if (!el) return 0;

  const next = ESSAY_SECTIONS[index + 1];
  const endEl = next
    ? document.getElementById(next.id)
    : document.querySelector("footer");

  const start = el.getBoundingClientRect().top;
  const end = endEl
    ? endEl.getBoundingClientRect().top
    : el.getBoundingClientRect().bottom;

  const span = end - start;
  if (span <= 0) return 1;
  return Math.min(1, Math.max(0, (marker - start) / span));
}

function railFill(index: number, activeId: string, progress: number): number {
  const activeIndex = ESSAY_SECTIONS.findIndex((s) => s.id === activeId);
  if (index < activeIndex) return 1;
  if (index > activeIndex) return 0;
  return progress;
}

export function EssayNav() {
  const [active, setActive] = useState(ESSAY_SECTIONS[0]?.id ?? "");
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sync = () => {
      const contents = document.getElementById("contents");
      const pastContents = contents
        ? contents.getBoundingClientRect().bottom < window.innerHeight * 0.55
        : window.scrollY > 420;
      const nextActive = activeSectionId();
      setVisible(pastContents);
      setActive(nextActive);
      setProgress(sectionProgress(nextActive));
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <nav
      className={`${styles.guide} ${visible ? styles.guideShow : ""}`}
      aria-label="Essay sections"
    >
      <ol className={styles.guideList}>
        {ESSAY_SECTIONS.map((section, index) => {
          const isActive = section.id === active;
          const fill = railFill(index, active, progress);
          const isLast = index === ESSAY_SECTIONS.length - 1;
          return (
            <li
              key={section.id}
              className={styles.guideItem}
              style={{ flexGrow: section.weight }}
            >
              <a
                className={`${styles.guideLink} ${
                  isActive ? styles.guideLinkActive : ""
                }`}
                href={`#${section.id}`}
                aria-current={isActive ? "true" : undefined}
                title={`Part ${section.part}: ${section.title}`}
              >
                <span className={styles.vh}>
                  Part {section.part}: {section.title}
                </span>
              </a>
              {!isLast ? (
                <span className={styles.guideRail} aria-hidden="true">
                  <span
                    className={styles.guideRailFill}
                    style={{ transform: `scaleY(${fill})` }}
                  />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
