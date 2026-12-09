"use client";

import {
  Fragment,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";
import { scribbleOnHover } from "./journalAudio";
import styles from "../cook.module.css";

type InkLinkShared = {
  children: string;
  /** Optional leading mark (e.g. TOC numeral) kept outside the jiggle words. */
  leading?: ReactNode;
  className?: string;
  /** `hover` draws the scribble in on interact; `always` keeps it inked. */
  underline?: "hover" | "always";
  /** Softer lift for secondary actions like form submit. */
  intensity?: "full" | "light";
};

type InkLinkAsAnchor = InkLinkShared & {
  as?: "a";
  href: string;
} & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "className" | "prefix" | "href"
>;

type InkLinkAsButton = InkLinkShared & {
  as: "button";
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className" | "prefix"
>;

export type InkLinkProps = InkLinkAsAnchor | InkLinkAsButton;

function wordMotion(index: number): CSSProperties {
  const lift = -(1.3 + (index % 3) * 0.55);
  const twist = (index % 2 === 0 ? -1 : 1) * (0.55 + (index % 3) * 0.28);
  return {
    "--ink-lift": `${lift}px`,
    "--ink-twist": `${twist}deg`,
  } as CSSProperties;
}

function InkRule() {
  return (
    <svg
      className={styles.inkRule}
      viewBox="0 0 240 14"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M3 9.5 C 38 6.2, 80 10.8, 124 7.6 S 196 5.6, 236 8.2"
        pathLength={1}
      />
      <path
        d="M18 11.8 C 64 10.1, 120 12.6, 178 10.3 S 214 9.4, 232 11.1"
        pathLength={1}
      />
      <path
        d="M10 7.4 C 52 9.2, 108 5.6, 164 8.4 S 208 10.6, 230 6.9"
        pathLength={1}
        opacity={0.4}
      />
    </svg>
  );
}

/**
 * Clickable journal affordance: wobbly ink underline + per-word hover lift.
 * Use for cover TOC, turn-the-page, form submit, and similar scribble links.
 */
export function InkLink(props: InkLinkProps) {
  const {
    children,
    leading,
    className,
    underline = "hover",
    intensity = "full",
  } = props;

  const words = children.trim().split(/\s+/).filter(Boolean);
  const classes = [
    styles.inkAffordance,
    intensity === "light" ? styles.inkLight : "",
    underline === "always" ? styles.inkRuleAlways : styles.inkRuleHover,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  const scribbleWeight = intensity === "light" ? 0.6 : 1;

  const body = (
    <>
      <span className={styles.inkText}>
        {leading ? <span className={styles.inkPrefix}>{leading}</span> : null}
        {leading ? " " : null}
        {words.map((word, i) => (
          <Fragment key={`${i}-${word}`}>
            {i > 0 ? " " : null}
            <span className={styles.inkWord} style={wordMotion(i)}>
              {word}
            </span>
          </Fragment>
        ))}
      </span>
      <InkRule />
    </>
  );

  if (props.as === "button") {
    const {
      as: _as,
      children: _children,
      leading: _leading,
      className: _className,
      underline: _underline,
      intensity: _intensity,
      type = "button",
      ...rest
    } = props;
    return (
      <button
        className={classes}
        type={type}
        {...rest}
        {...scribbleOnHover(rest, scribbleWeight)}
      >
        {body}
      </button>
    );
  }

  const {
    as: _as,
    children: _children,
    leading: _leading,
    className: _className,
    underline: _underline,
    intensity: _intensity,
    href,
    ...rest
  } = props;

  return (
    <a
      className={classes}
      href={href}
      {...rest}
      {...scribbleOnHover(rest, scribbleWeight)}
    >
      {body}
    </a>
  );
}
