"use client";

import {
  Fragment,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
} from "react";
import { journalSound } from "./journalAudio";

export type HandwrittenNoteProps = {
  children: string;
  className?: string;
  /** Extra class on each nowrap word span (e.g. hover jiggle). */
  wordClassName?: string;
  /** Render as this element (default: p). */
  as?: ElementType;
  /** Show the note fully written, with no write-on. */
  instant?: boolean;
  /**
   * While false the note is blank; when it flips to true the note writes in.
   * Tie this to the snapped chapter so mid-scroll pages stay clean.
   */
  armed?: boolean;
  /** Milliseconds to wait after arming before the pen starts. */
  delay?: number;
  /** Slight tilt in degrees. Keep tiny so the drawings stay primary. */
  tilt?: number;
} & Omit<
  ComponentPropsWithoutRef<"button">,
  "as" | "children" | "className" | "style"
>;

const SR_ONLY: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Handwritten note that “writes in” letter by letter when armed.
 * Words are kept whole (nowrap) and joined by real spaces so lines wrap
 * naturally instead of running off the page.
 */
export function HandwrittenNote({
  children,
  className,
  wordClassName,
  as: Tag = "p",
  instant = false,
  armed = true,
  delay = 0,
  tilt,
  ...rest
}: HandwrittenNoteProps) {
  const text = children;
  // Split on plain spaces only, so U+00A0 can hold a phrase together.
  const words = text.split(/[ \n\t]+/).filter(Boolean);
  const total = words.reduce((n, word) => n + Array.from(word).length, 0);
  const [progress, setProgress] = useState(instant ? 1 : 0);

  useEffect(() => {
    if (instant || prefersReducedMotion()) {
      setProgress(armed || instant ? 1 : 0);
      return;
    }
    if (!armed) {
      setProgress(0);
      return;
    }

    setProgress(0);
    const duration = Math.min(1300, 320 + total * 22);
    let raf = 0;
    let started = 0;
    let liftPen = () => {};
    const timer = window.setTimeout(() => {
      liftPen = journalSound.write(duration);
      started = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - started) / duration);
        setProgress(t);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      liftPen();
    };
  }, [armed, delay, instant, total]);

  const revealed = Math.ceil(progress * total);
  const style: CSSProperties | undefined = tilt
    ? { rotate: `${tilt}deg` }
    : undefined;

  let index = 0;

  return (
    <Tag className={className} style={style} {...rest}>
      <span style={SR_ONLY}>{text.replace(/\u00a0/g, " ")}</span>
      {words.map((word, w) => {
        const lift = -(1.3 + (w % 3) * 0.55);
        const twist = (w % 2 === 0 ? -1 : 1) * (0.55 + (w % 3) * 0.28);
        const wordStyle: CSSProperties = {
          whiteSpace: "nowrap",
          ...(wordClassName
            ? ({
                "--ink-lift": `${lift}px`,
                "--ink-twist": `${twist}deg`,
              } as CSSProperties)
            : null),
        };
        return (
          <Fragment key={`${w}-${word}`}>
            {w > 0 ? " " : null}
            <span
              aria-hidden="true"
              className={wordClassName}
              style={wordStyle}
            >
              {Array.from(word).map((ch, c) => {
                const written = index++ < revealed;
                return (
                  <span
                    key={c}
                    style={{
                      opacity: written ? 1 : 0,
                      transition: "opacity 140ms ease-out",
                    }}
                  >
                    {ch === "\u00a0" ? " " : ch}
                  </span>
                );
              })}
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}
