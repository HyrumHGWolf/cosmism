"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ContactForm } from "./ContactForm";
import { HandwrittenNote } from "./HandwrittenNote";
import { InkLink } from "./InkLink";
import { journalSound, scribbleOnHover, useJournalSounds } from "./journalAudio";
import styles from "../cook.module.css";

export type ChapterId =
  | "cover"
  | "task"
  | "museum"
  | "duty"
  | "building"
  | "contact";

const CHAPTERS: ChapterId[] = [
  "cover",
  "task",
  "museum",
  "duty",
  "building",
  "contact",
];

type PieceId =
  | "elevation"
  | "floorPlan"
  | "pillar"
  | "tower"
  | "battlement"
  | "window";

/**
 * `ink` is the drawn area inside each PNG as fractions of the image
 * [x, y, width, height]; `ratio` is that area's aspect. Pieces are sized to
 * their ink so layout percentages land on the drawing, not its padding.
 */
const PIECES: Record<PieceId, { src: string; ink: number[]; ratio: number }> = {
  elevation: {
    src: "/images/tdw/elevation.png?v=9",
    ink: [0.0101, 0.0075, 0.9786, 0.9841],
    ratio: 0.7398,
  },
  floorPlan: {
    src: "/images/tdw/floorplan.png?v=13",
    ink: [0.0234, 0.0111, 0.95, 0.8458],
    ratio: 1.9967,
  },
  pillar: {
    src: "/images/tdw/pillar.png?v=8",
    ink: [0.3218, 0.0035, 0.3495, 0.9766],
    ratio: 0.2684,
  },
  tower: {
    src: "/images/tdw/tower.png?v=8",
    ink: [0.2199, 0.0139, 0.5532, 0.9852],
    ratio: 0.4211,
  },
  battlement: {
    src: "/images/tdw/battlement.png?v=8",
    ink: [0.0234, 0.2444, 0.9531, 0.5389],
    ratio: 3.1443,
  },
  window: {
    src: "/images/tdw/window.png?v=8",
    ink: [0.1227, 0.0182, 0.7616, 0.8984],
    ratio: 0.6357,
  },
};

const PIECE_ORDER: PieceId[] = [
  "elevation",
  "window",
  "pillar",
  "tower",
  "floorPlan",
  "battlement",
];

/** Keep --frame-w/h on .page equal to the layout viewport (fixed paper size). */
function usePaperFrameSize() {
  useLayoutEffect(() => {
    const page = document.querySelector(`.${styles.page}`) as HTMLElement | null;
    if (!page) return;

    const sync = () => {
      const { clientWidth: w, clientHeight: h } = document.documentElement;
      page.style.setProperty("--frame-w", `${w}px`);
      page.style.setProperty("--frame-h", `${h}px`);
    };

    sync();
    window.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("resize", sync);
    };
  }, []);
}

/**
 * Looking-glass wafer: full-viewport paper (same as .page::before) clipped
 * to this caption’s oval, so fill always matches the paper behind it.
 */
function CaptionGlass({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const paneRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const pane = paneRef.current;
    if (!root || !pane) return;

    let raf = 0;
    const sync = () => {
      const r = root.getBoundingClientRect();
      // Expand slightly past the text box (matches prior inset waffle).
      const padX = Math.max(4, r.height * 0.35);
      const padY = Math.max(2, r.height * 0.18);
      const w = r.width + padX * 2;
      const h = r.height + padY * 2;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      pane.style.setProperty("--glass-w", `${w}px`);
      pane.style.setProperty("--glass-h", `${h}px`);
      pane.style.setProperty("--glass-cx", `${cx}px`);
      pane.style.setProperty("--glass-cy", `${cy}px`);
    };

    const loop = () => {
      sync();
      raf = window.requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener("scroll", sync, true);
    window.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("resize", sync);
    window.visualViewport?.addEventListener("scroll", sync);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", sync, true);
      window.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("resize", sync);
      window.visualViewport?.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <span ref={rootRef} className={styles.captionGlass}>
      <span ref={paneRef} className={styles.captionGlassPane} aria-hidden="true" />
      {children}
    </span>
  );
}

/** Cover TOC labels — ride under each drawing so they stay centered with it. */
const COVER_CAPTIONS: Partial<
  Record<
    PieceId,
    { href: string; numeral?: string; label: string; delay?: number }
  >
> = {
  elevation: { href: "#task", numeral: "i.", label: "Common Task", delay: 200 },
  floorPlan: { href: "#museum", numeral: "ii.", label: "temple-museum", delay: 320 },
  pillar: { href: "#duty", numeral: "iii.", label: "four pillars", delay: 440 },
  tower: { href: "#building", numeral: "iv.", label: "first building", delay: 560 },
  battlement: { href: "#contact", numeral: "v.", label: "come to work", delay: 680 },
  /** No caption — click advances to the next page */
  window: { href: "#task", label: "Turn the page" },
};

function Piece({
  id,
  caption,
  href,
  label,
}: {
  id: PieceId;
  caption?: ReactNode;
  href?: string;
  label?: string;
}) {
  const { src, ink, ratio } = PIECES[id];
  const [x, y, w, h] = ink;
  const vars = {
    "--ar": ratio,
    "--ix": x,
    "--iy": y,
    "--iw": w,
    "--ih": h,
  } as CSSProperties;

  return (
    <div className={styles.piece} data-piece={id} style={vars}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.pieceImg} src={src} alt="" draggable={false} />
      {href ? (
        <a
          className={styles.pieceHit}
          href={href}
          aria-label={label ?? undefined}
          {...scribbleOnHover()}
        />
      ) : null}
      {caption}
    </div>
  );
}

/** Phone chapter header art — scrolls away with the page. */
function ChapterArt({ piece }: { piece: PieceId }) {
  return (
    <div className={styles.chapterArt} aria-hidden="true">
      <Piece id={piece} />
    </div>
  );
}

/** Freehand pencil marks. Paths use pathLength=1 so CSS can draw them on. */
const MARKS = {
  underline: {
    viewBox: "0 0 240 14",
    d: [
      "M3 9.5 C 38 6.2, 80 10.8, 124 7.6 S 196 5.6, 236 8.2",
      "M28 11.6 C 70 10.2, 128 12.4, 176 10.4",
    ],
  },
  arrowLeft: {
    viewBox: "0 0 120 48",
    d: ["M116 30 C 88 36, 50 34, 10 16", "M10 16 L 22 14", "M10 16 L 17 26"],
  },
  arrowUpLeft: {
    viewBox: "0 0 90 80",
    d: ["M84 74 C 70 52, 44 26, 10 10", "M10 10 L 22 9", "M10 10 L 15 21"],
  },
  arrowRight: {
    viewBox: "0 0 120 40",
    d: ["M4 22 C 34 30, 76 30, 110 18", "M110 18 L 98 14", "M110 18 L 101 27"],
  },
  /**
   * Phone connectors: compact marks that live in the gap between a note
   * and the drawing above it. Tip near the top edge, base near the bottom —
   * CSS keeps them clear of both image and text.
   */
  hookUp: {
    viewBox: "0 0 72 96",
    d: [
      "M26 90 C 16 70, 14 48, 26 30 C 34 18, 44 11, 50 6",
      "M50 6 L 32 22",
      "M50 6 L 62 24",
    ],
  },
  hookUpRight: {
    viewBox: "0 0 96 96",
    d: [
      "M20 90 C 18 66, 28 44, 46 28 C 58 18, 72 11, 82 6",
      "M82 6 L 62 18",
      "M82 6 L 80 28",
    ],
  },
  hookUpCenter: {
    viewBox: "0 0 64 96",
    d: [
      "M32 90 C 20 68, 18 46, 26 28 C 32 18, 38 11, 42 6",
      "M42 6 L 26 22",
      "M42 6 L 54 24",
    ],
  },
  /** Phone: from a side note, curve left into a centered drawing. */
  hookLeft: {
    viewBox: "0 0 88 52",
    d: [
      "M80 34 C 58 42, 34 36, 12 16",
      "M12 16 L 26 12",
      "M12 16 L 22 28",
    ],
  },
  /** Phone: from a left-side note, curve right into a centered drawing. */
  hookRight: {
    viewBox: "0 0 88 52",
    d: [
      "M8 34 C 30 42, 54 36, 76 16",
      "M76 16 L 62 12",
      "M76 16 L 66 28",
    ],
  },
  /** Phone: from text above-left — soft drop, then ease horizontal into the drawing. */
  hookDownRight: {
    viewBox: "0 0 120 110",
    d: [
      "M16 10 C 22 36, 30 58, 42 72 C 56 86, 78 92, 108 90",
      "M108 90 L 92 80",
      "M108 90 L 96 102",
    ],
  },
  /** Phone: from the left of a note, up into the bottom-left of the art. */
  hookUpLeft: {
    viewBox: "0 0 80 100",
    d: [
      "M60 94 C 52 72, 30 48, 20 26 C 16 16, 14 8, 18 4",
      "M18 4 L 6 14",
      "M18 4 L 30 14",
    ],
  },
  tick: {
    viewBox: "0 0 60 10",
    d: ["M2 5.6 C 16 4.2, 34 6.4, 58 4.8"],
  },
  asterisk: {
    viewBox: "0 0 24 24",
    d: ["M12 3 L 12.4 21", "M4 7.5 L 20 16.2", "M20.2 7 L 3.8 16.6"],
  },
} as const;

function Mark({
  kind,
  className,
  delay = 0,
}: {
  kind: keyof typeof MARKS;
  className?: string;
  delay?: number;
}) {
  const { viewBox, d } = MARKS[kind];
  return (
    <svg
      className={`${styles.mark} ${className ?? ""}`}
      viewBox={viewBox}
      aria-hidden="true"
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {d.map((path, i) => (
        <path key={i} d={path} pathLength={1} />
      ))}
    </svg>
  );
}

/** Fades up once the chapter has snapped; `delay` staggers reading order. */
function Reveal({
  as: Tag = "p",
  className,
  delay = 0,
  children,
  ...rest
}: {
  as?: "p" | "div" | "blockquote" | "ol" | "figcaption" | "button";
  className?: string;
  delay?: number;
  children: ReactNode;
} & Record<string, unknown>) {
  return (
    <Tag
      className={`${styles.reveal} ${className ?? ""}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SheetFooter() {
  return (
    <footer className={styles.sheetCaption}>
      <svg
        className={styles.rule}
        viewBox="0 0 1200 14"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M4 6.6 C 90 5.1, 180 7.9, 280 6.2 S 460 8.4, 560 6.6 S 740 8.1, 860 6.3 S 1040 8.2, 1196 6.8"
          strokeWidth="1.1"
        />
        <path
          d="M10 10.2 C 120 9.2, 250 10.9, 380 9.6 S 620 11, 740 9.8 S 960 10.8, 1190 9.9"
          strokeWidth="0.55"
          opacity="0.6"
        />
      </svg>
      <div className={styles.captionRow}>
        <p className={styles.captionNote}>
          The Common Task
          <br />
          is the only work
        </p>
        <div className={styles.captionCenter}>
          <p className={styles.captionTitle}>Temple of Divine Wisdom</p>
          <p className={styles.captionSubtitle}>
            <span>
              A House of Science &amp; Prayer
              <span className={styles.captionSep} aria-hidden="true">
                {" "}
                ·
              </span>
            </span>
            <span className={styles.captionRussian} lang="ru">
              Храм Премудрости Божией
            </span>
          </p>
        </div>
        <p className={`${styles.captionNote} ${styles.captionNoteRight}`}>
          Until the last grave
          <br />
          is empty
        </p>
      </div>
    </footer>
  );
}

/**
 * Page-corner peel above the fixed footer baseline. Hover peels it open on
 * fine pointers; a drag up/left finishes the turn (phone: the main gesture).
 * Also peels once on every snap change.
 */
function PageCorner({
  chapter,
  onTurn,
}: {
  chapter: ChapterId;
  onTurn: () => void;
}) {
  const [mode, setMode] = useState<"hint" | "idle" | "flip" | "pull">("hint");
  const [flipKey, setFlipKey] = useState(0);
  const [peel, setPeel] = useState(0);
  const prevChapter = useRef<ChapterId | null>(null);
  const dragRef = useRef<{
    id: number;
    x0: number;
    y0: number;
    pulled: boolean;
    peel: number;
  } | null>(null);
  /** Ignore the synthetic click after a pointer-handled turn/cancel. */
  const suppressClick = useRef(false);

  const turn = () => {
    setMode("flip");
    setFlipKey((k) => k + 1);
    setPeel(0);
    onTurn();
  };

  useEffect(() => {
    if (prevChapter.current === null) {
      prevChapter.current = chapter;
      return;
    }
    if (prevChapter.current === chapter) return;
    prevChapter.current = chapter;
    setMode("flip");
    setFlipKey((k) => k + 1);
  }, [chapter]);

  useEffect(() => {
    if (mode !== "flip") return;
    const done = window.setTimeout(() => setMode("idle"), 900);
    return () => window.clearTimeout(done);
  }, [mode, flipKey]);

  return (
    <button
      type="button"
      className={styles.pageCorner}
      data-mode={mode}
      style={{ "--peel": peel } as CSSProperties}
      aria-label="Turn the page"
      onPointerEnter={(event) => {
        // Phones synthesize mouse pointerenter after taps — only real hover peels.
        if (
          event.pointerType !== "touch" &&
          window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          journalSound.peel();
        }
      }}
      onFocus={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          journalSound.peel();
        }
      }}
      onPointerDown={(event) => {
        if (mode === "flip" || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
          id: event.pointerId,
          x0: event.clientX,
          y0: event.clientY,
          pulled: false,
          peel: 0,
        };
        setMode("pull");
        setPeel(0);
      }}
      onPointerMove={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== event.pointerId) return;
        // Peel open by dragging up and/or left from the bottom-right corner.
        const dx = Math.max(0, drag.x0 - event.clientX);
        const dy = Math.max(0, drag.y0 - event.clientY);
        const next = Math.min(1, Math.hypot(dx, dy) / 78);
        if (next > 0.1 && !drag.pulled) {
          drag.pulled = true;
          journalSound.peel();
        }
        drag.peel = next;
        setPeel(next);
      }}
      onPointerUp={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== event.pointerId) return;
        const amount = drag.peel;
        const pulled = drag.pulled;
        const touch = event.pointerType === "touch";
        dragRef.current = null;
        suppressClick.current = true;
        // Phone: a lighter peel still turns; desktop keeps a firmer pull.
        if (pulled && amount < (touch ? 0.22 : 0.42)) {
          setPeel(0);
          setMode("idle");
          return;
        }
        // Tap, or a peel past the threshold → slide to the next page.
        turn();
      }}
      onPointerCancel={() => {
        if (!dragRef.current) return;
        dragRef.current = null;
        suppressClick.current = true;
        setPeel(0);
        setMode("idle");
      }}
      onClick={() => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        // Keyboard activation (Enter / Space).
        turn();
      }}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient
            id="page-corner-under"
            gradientUnits="userSpaceOnUse"
            x1="52"
            y1="52"
            x2="100"
            y2="100"
          >
            <stop offset="0" stopColor="#8a6d45" />
            <stop offset="0.32" stopColor="#bba077" />
            <stop offset="1" stopColor="#d2bc94" />
          </linearGradient>
          <linearGradient
            id="page-corner-back"
            gradientUnits="userSpaceOnUse"
            x1="53"
            y1="53"
            x2="22"
            y2="22"
          >
            <stop offset="0" stopColor="#c9b087" />
            <stop offset="0.22" stopColor="#ece0c4" />
            <stop offset="0.65" stopColor="#f4ead3" />
            <stop offset="1" stopColor="#e2d0ad" />
          </linearGradient>
          <filter
            id="page-corner-lift"
            x="-25%"
            y="-25%"
            width="160%"
            height="160%"
          >
            <feDropShadow
              dx="1.6"
              dy="2.2"
              stdDeviation="2.2"
              floodColor="#3a2a18"
              floodOpacity="0.38"
            />
          </filter>
        </defs>
        <g className={styles.cornerHover}>
          <g key={flipKey} className={styles.cornerFold} data-mode={mode}>
            <path
              className={styles.cornerPaper}
              d="M100 0 Q 56 56 0 100 L 100 100 Z"
              fill="url(#page-corner-under)"
            />
            <path
              className={styles.cornerHatch}
              d="M74 95.5 L 95.5 74 M 83.5 97.5 L 97.5 83.5 M 91.5 99 L 99 91.5"
            />
            <path
              className={styles.cornerPaper}
              d="M100 0 C 74 6, 44 14, 24 24 C 14 44, 6 74, 0 100 Q 56 56 100 0 Z"
              fill="url(#page-corner-back)"
              filter="url(#page-corner-lift)"
            />
            <path
              className={styles.cornerEdge}
              d="M100 0 C 74 6, 44 14, 24 24 C 14 44, 6 74, 0 100"
            />
            <path
              className={styles.cornerEdge}
              d="M95.5 2.4 C 72 8.6, 47 15.6, 27.4 23.2"
              opacity="0.45"
            />
          </g>
        </g>
      </svg>
    </button>
  );
}

export function Sketchbook() {
  const [chapter, setChapter] = useState<ChapterId>("cover");
  /** False while scrolling/snapping: hides text so mid-states stay clean. */
  const [settled, setSettled] = useState(true);
  const [isPhone, setIsPhone] = useState(false);
  usePaperFrameSize();
  const chapterRefs = useRef<Partial<Record<ChapterId, HTMLElement | null>>>(
    {},
  );
  const chaptersRef = useRef<HTMLDivElement | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Stops the Russian→English hover scribble when the pointer leaves. */
  const stopTaskScribble = useRef<(() => void) | null>(null);
  useJournalSounds();

  const mobileBookMq = () =>
    window.matchMedia("(max-width: 640px), (max-aspect-ratio: 5/4)");

  /** Desktop delay, or phone delay — phone runs top-of-page first. */
  const d = (desktop: number, phone: number) => (isPhone ? phone : desktop);

  const scrollToChapter = (id: ChapterId, behavior: ScrollBehavior = "smooth") => {
    const el = chapterRefs.current[id];
    if (!el) return;
    // Start the art morph immediately — don't wait for intersection settle.
    setChapter(id);
    setSettled(true);
    if (mobileBookMq().matches) {
      const scroller = chaptersRef.current;
      if (scroller) {
        scroller.scrollTo({ left: el.offsetLeft, behavior });
      } else {
        el.scrollIntoView({ behavior, inline: "start", block: "nearest" });
      }
    } else {
      el.scrollIntoView({ behavior, block: "start" });
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("sketchbook-snap");
    const syncMobileClass = () => {
      const phone = mobileBookMq().matches;
      root.classList.toggle("sketchbook-mobile", phone);
      setIsPhone(phone);
    };
    syncMobileClass();
    const mq = mobileBookMq();
    mq.addEventListener("change", syncMobileClass);
    return () => {
      root.classList.remove("sketchbook-snap", "sketchbook-mobile");
      mq.removeEventListener("change", syncMobileClass);
    };
  }, []);

  useEffect(() => {
    const ratios = new Map<ChapterId, number>();
    let io: IntersectionObserver | null = null;
    let scroller: HTMLElement | Window = window;
    let resting: ChapterId = "cover";
    let turned = false;

    const nearestChapter = (): ChapterId => {
      const mobile = mobileBookMq().matches;
      let best: ChapterId = "cover";
      let bestDist = Number.POSITIVE_INFINITY;
      for (const id of CHAPTERS) {
        const el = chapterRefs.current[id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = mobile ? Math.abs(rect.left) : Math.abs(rect.top);
        if (dist < bestDist) {
          bestDist = dist;
          best = id;
        }
      }
      return best;
    };

    // One flip per gesture, heard as the next page takes over rather than
    // after it lands; a contents jump across several chapters is one turn.
    const turnTo = (id: ChapterId) => {
      if (turned || id === resting) return;
      turned = true;
      journalSound.flip();
    };

    const pickFocus = () => {
      let best: ChapterId = "cover";
      let bestRatio = -1;
      for (const id of CHAPTERS) {
        const r = ratios.get(id) ?? 0;
        if (r > bestRatio) {
          bestRatio = r;
          best = id;
        }
      }
      if (bestRatio < 0.4) return;
      turnTo(best);
      setChapter((prev) => (prev === best ? prev : best));
    };

    const settle = () => {
      const id = nearestChapter();
      turnTo(id);
      resting = id;
      turned = false;
      setChapter(id);
      setSettled(true);
    };

    const onScroll = () => {
      // Don't blank the sheet during horizontal phone swipes.
      if (!mobileBookMq().matches) setSettled(false);
      if (settleTimer.current) clearTimeout(settleTimer.current);
      settleTimer.current = setTimeout(settle, 160);
    };

    const onScrollEnd = () => {
      if (settleTimer.current) clearTimeout(settleTimer.current);
      settle();
    };

    const bind = () => {
      io?.disconnect();
      if (scroller === window) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("scrollend", onScrollEnd);
      } else {
        scroller.removeEventListener("scroll", onScroll);
        scroller.removeEventListener("scrollend", onScrollEnd);
      }

      const nodes = CHAPTERS.map((id) => chapterRefs.current[id]).filter(
        Boolean,
      ) as HTMLElement[];
      if (!nodes.length) return;

      const mobile = mobileBookMq().matches;
      scroller = mobile && chaptersRef.current ? chaptersRef.current : window;
      resting = nearestChapter();
      turned = false;

      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const id = entry.target.getAttribute(
              "data-chapter",
            ) as ChapterId | null;
            if (!id) continue;
            ratios.set(id, entry.intersectionRatio);
          }
          pickFocus();
        },
        {
          root: mobile && chaptersRef.current ? chaptersRef.current : null,
          threshold: [0, 0.25, 0.4, 0.55, 0.65, 0.75, 0.9, 1],
        },
      );
      for (const node of nodes) io.observe(node);

      scroller.addEventListener("scroll", onScroll, { passive: true });
      scroller.addEventListener("scrollend", onScrollEnd);
    };

    bind();
    const mq = mobileBookMq();
    mq.addEventListener("change", bind);

    return () => {
      mq.removeEventListener("change", bind);
      io?.disconnect();
      if (scroller === window) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("scrollend", onScrollEnd);
      } else {
        scroller.removeEventListener("scroll", onScroll);
        scroller.removeEventListener("scrollend", onScrollEnd);
      }
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest?.(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href")?.slice(1);
      if (!hash) return;
      const id = (hash === "top" ? "cover" : hash) as ChapterId;
      if (!CHAPTERS.includes(id)) return;
      event.preventDefault();
      scrollToChapter(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Phone pages are full-width sheets — keep copy visible while swiping.
  // Desktop still blanks mid-scroll so absolute layers don't overlap.
  const is = (id: ChapterId) => {
    if (chapter !== id) return false;
    if (typeof window !== "undefined" && mobileBookMq().matches) return true;
    return settled;
  };

  const goToNextChapter = () => {
    const idx = CHAPTERS.indexOf(chapter);
    if (idx < 0 || idx >= CHAPTERS.length - 1) return;
    scrollToChapter(CHAPTERS[idx + 1]);
  };

  const goToPrevChapter = () => {
    const idx = CHAPTERS.indexOf(chapter);
    if (idx <= 0) return;
    scrollToChapter(CHAPTERS[idx - 1]);
  };

  /**
   * Phone cover: swipe anywhere — including over drawings — turns the page.
   * Drawing hit-links sit above the scroller, so we own the gesture here and
   * only let a true tap fall through as a click.
   */
  useEffect(() => {
    if (!isPhone) return;
    const root = document.querySelector(`.${styles.page}`);
    if (!(root instanceof HTMLElement)) return;

    let x0 = 0;
    let y0 = 0;
    let active = false;
    let axis: "undecided" | "x" | "y" = "undecided";
    let startEl: Element | null = null;

    const ignoreTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return true;
      if (target.closest("input, textarea, select, label")) return true;
      // Corner button owns its peel drag.
      if (target.closest(`.${styles.pageCorner}`)) return true;
      return false;
    };

    const suppressClick = (el: Element | null) => {
      if (!el) return;
      const lock = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
      };
      el.addEventListener("click", lock, true);
      window.setTimeout(() => el.removeEventListener("click", lock, true), 450);
    };

    const onStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || ignoreTarget(event.target)) return;
      active = true;
      axis = "undecided";
      startEl = event.target instanceof Element ? event.target : null;
      x0 = event.touches[0].clientX;
      y0 = event.touches[0].clientY;
    };

    const onMove = (event: TouchEvent) => {
      if (!active || event.touches.length !== 1) return;
      const dx = event.touches[0].clientX - x0;
      const dy = event.touches[0].clientY - y0;
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      if (axis === "undecided" && (ax > 10 || ay > 10)) {
        axis = ax >= ay ? "x" : "y";
      }
      // Once it's a horizontal page swipe, don't let links steal the gesture.
      if (axis === "x" && chapter === "cover") {
        event.preventDefault();
      }
    };

    const onEnd = (event: TouchEvent) => {
      if (!active) return;
      active = false;
      const touch = event.changedTouches[0];
      if (!touch) {
        axis = "undecided";
        return;
      }
      const dx = touch.clientX - x0;
      const dy = touch.clientY - y0;
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const decided = axis;
      axis = "undecided";

      // Bottom-right: swipe up (or up-left) turns the page.
      if (x0 > w * 0.55 && y0 > h * 0.62 && dy < -36 && ay >= ax * 0.6) {
        suppressClick(startEl);
        goToNextChapter();
        return;
      }

      // Cover only — later pages use the native horizontal scroller.
      if (chapter !== "cover") return;
      if (decided === "y") return;
      if (ax < 40 || ax < ay * 1.05) return;
      suppressClick(startEl);
      if (dx < 0) goToNextChapter();
      else goToPrevChapter();
    };

    const onCancel = () => {
      active = false;
      axis = "undecided";
      startEl = null;
    };

    root.addEventListener("touchstart", onStart, { passive: true, capture: true });
    root.addEventListener("touchmove", onMove, { passive: false, capture: true });
    root.addEventListener("touchend", onEnd, { passive: true, capture: true });
    root.addEventListener("touchcancel", onCancel, { passive: true, capture: true });
    return () => {
      root.removeEventListener("touchstart", onStart, true);
      root.removeEventListener("touchmove", onMove, true);
      root.removeEventListener("touchend", onEnd, true);
      root.removeEventListener("touchcancel", onCancel, true);
    };
  }, [isPhone, chapter]);

  const chapterProps = (id: ChapterId, label: string, className: string) => ({
    id: id === "cover" ? "top" : id,
    "data-chapter": id,
    "data-snapped": is(id) ? "true" : "false",
    "aria-label": label,
    className: [styles.chapter, className].filter(Boolean).join(" "),
    ref: (el: HTMLElement | null) => {
      chapterRefs.current[id] = el;
    },
  });

  return (
    <main
      className={styles.page}
      data-active-chapter={chapter}
      data-phone-ui={isPhone ? "true" : undefined}
    >
      <div className={styles.story}>
        <div
          className={styles.artSticky}
          aria-hidden={chapter === "cover" ? undefined : true}
        >
          <div className={styles.artStageShell}>
            <div
              className={`${styles.frame} ${styles.artStage}`}
              data-focus={chapter}
              data-cover-armed={is("cover") ? "true" : "false"}
            >
              <nav className={styles.coverContents} aria-label="Contents">
                {PIECE_ORDER.map((id) => {
                  const cap = COVER_CAPTIONS[id];
                  const showCaption = Boolean(cap?.numeral);
                  return (
                    <Piece
                      key={id}
                      id={id}
                      href={cap?.href}
                      label={
                        cap
                          ? cap.numeral
                            ? `${cap.numeral} ${cap.label}`
                            : cap.label
                          : undefined
                      }
                      caption={
                        showCaption && cap ? (
                          <div className={styles.pieceCaption}>
                            <CaptionGlass>
                              <Reveal as="div" delay={cap.delay ?? 0}>
                                <InkLink
                                  href={cap.href}
                                  leading={
                                    <span className={styles.numeral}>{cap.numeral}</span>
                                  }
                                >
                                  {cap.label}
                                </InkLink>
                              </Reveal>
                            </CaptionGlass>
                          </div>
                        ) : null
                      }
                    />
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        <div className={styles.chapters} ref={chaptersRef}>
          {/* COVER: hero scribble; piece captions ride under the drawings above */}
          <section {...chapterProps("cover", "Sketchbook cover", styles.cover)}>
            <div className={styles.frame}>
              <div className={styles.coverBoardShell}>
              <div className={styles.coverBoard}>
                <h1 className={styles.srOnly}>Temple of Divine Wisdom</h1>
                <div className={styles.coverHero}>
                  <div className={styles.heroJumpGroup}>
                    <CaptionGlass>
                      <HandwrittenNote
                        as="button"
                        type="button"
                        className={`${styles.hero} ${styles.heroJump}`}
                        wordClassName={styles.inkWord}
                        armed={is("cover")}
                        delay={250}
                        tilt={-2.2}
                        aria-label="Go to the Common Task"
                        {...scribbleOnHover()}
                        onClick={() => scrollToChapter("task")}
                      >
                        resurrection starts here
                      </HandwrittenNote>
                    </CaptionGlass>
                    <Mark kind="underline" className={styles.heroRule} delay={1400} />
                  </div>
                </div>
              </div>
              </div>
            </div>
          </section>

          {/* i. COMMON TASK: elevation left, entry right */}
          <section {...chapterProps("task", "The Common Task", styles.task)}>
            <div className={styles.frame}>
              <ChapterArt piece="elevation" />
              {!isPhone ? (
                <div
                  className={styles.taskLabel}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "touch") return;
                    stopTaskScribble.current?.();
                    stopTaskScribble.current = journalSound.write(560);
                  }}
                  onPointerLeave={() => {
                    stopTaskScribble.current?.();
                    stopTaskScribble.current = null;
                  }}
                >
                  <div className={styles.taskLabelRow}>
                    <Mark kind="arrowLeft" className={styles.taskArrow} delay={2300} />
                    <div className={styles.taskWhisperBlock}>
                      <HandwrittenNote
                        className={`${styles.whisper} ${styles.taskWhisper}`}
                        armed={is("task")}
                        delay={1600}
                        tilt={-1.6}
                        lang="ru"
                      >
                        Храм Премудрости Божией
                      </HandwrittenNote>
                      <span className={styles.taskTranslation} aria-hidden="true">
                        Temple of Divine Wisdom
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}
              <div className={`${styles.entry} ${styles.taskEntry}`}>
                <Reveal className={styles.kicker} delay={d(0, 480)}>
                  i. &nbsp;The Common Task
                </Reveal>
                <HandwrittenNote
                  as="h2"
                  className={styles.title}
                  armed={is("task")}
                  delay={d(150, 560)}
                >
                  Death is to be overcome.
                </HandwrittenNote>
                <Mark kind="underline" className={styles.titleRule} delay={d(1350, 1100)} />
                <Reveal className={styles.passage} delay={d(650, 1250)}>
                  The Common Task is humanity&apos;s shared duty: to overcome
                  death, restore life to all who have died, and bring nature
                  under intelligent and moral dominion so that life may continue
                  without end. That work belongs to every living person. It is
                  not a private hope. It is the Task.
                </Reveal>
                <Reveal className={styles.passage} delay={d(800, 1500)}>
                  Death is evil. With death, pain becomes permanent: what was
                  suffered cannot be healed, and what was unfinished cannot be
                  completed. Progress stops at the grave. Life itself is cut
                  short, and life is beautiful because it is the organ through
                  which blind matter at last perceives its own beauty. To end
                  that seeing is to extinguish the universe&apos;s only witness
                  to itself. Humanity must therefore live without end, or the
                  light that knows the world goes out.
                </Reveal>
                <Reveal className={styles.passage} delay={d(950, 1750)}>
                  Death is not to be accepted as final. The living bear a duty
                  to the dead and to the unborn. Science, prayer, and moral
                  labor are not separate callings; they are one work. Progress
                  that serves only the living is a refined form of forgetting.
                  Without the return, eternal life remains incomplete; or worse,
                  it fails altogether, stripped of the familial bonds on which
                  it depends. Consciousness yields to entropy. What might have
                  been a bright eternity collapses into a dark and vacant
                  universe.
                </Reveal>
              </div>
            </div>
          </section>

          {/* ii. TEMPLE-MUSEUM: entry left, plan right, Fyodorov beneath */}
          <section {...chapterProps("museum", "Temple-Museum", styles.museum)}>
            <div className={styles.frame}>
              <ChapterArt piece="floorPlan" />
              {!isPhone ? (
                <div className={styles.artNote}>
                  <Mark kind="arrowUpLeft" className={styles.museumArrow} delay={2400} />
                  <HandwrittenNote
                    className={`${styles.whisper} ${styles.museumWhisper}`}
                    armed={is("museum")}
                    delay={1700}
                    tilt={-2}
                  >
                    resurrection needs an address
                  </HandwrittenNote>
                </div>
              ) : null}
              <div className={`${styles.entry} ${styles.museumEntry}`}>
                <Reveal className={styles.kicker} delay={d(0, 480)}>
                  ii. &nbsp;The Temple-Museum · <span lang="ru">Храм Премудрости</span>
                </Reveal>
                <HandwrittenNote
                  as="h2"
                  className={styles.title}
                  armed={is("museum")}
                  delay={d(150, 560)}
                >
                  A house for the dead until their return.
                </HandwrittenNote>
                <Mark kind="underline" className={styles.titleRule} delay={d(1350, 1100)} />
                <Reveal className={styles.passage} delay={d(650, 1250)}>
                  The Task requires a house: temple, archive, school, and
                  laboratory joined as one. Not a cabinet of curiosities. Not a
                  church whose work ends when the liturgy does. A place where
                  science and prayer serve the same return, and the living keep
                  faith with those who wait.
                </Reveal>
                <Reveal className={styles.passage} delay={d(850, 1500)}>
                  The archive is a grave left deliberately open. Keep every
                  letter, photograph, and fragment of a life, because
                  restoration will need them. Remembrance alone is not enough.
                  We mean to see them stand among us again.
                </Reveal>
              </div>
              <Reveal as="blockquote" className={styles.quote} delay={d(1150, 1800)}>
                <p>
                  “The museum is not a collection of things, but a sobor of
                  persons; its activity is the restoration of the dead.”
                </p>
                <footer>N. F. Fyodorov</footer>
              </Reveal>
            </div>
          </section>

          {/* iii. FOUR PILLARS: entry left, pillar centered, duties orbit right */}
          <section {...chapterProps("duty", "Four pillars", styles.duty)}>
            <div className={styles.frame}>
              <div className={styles.dutyStage}>
                <ChapterArt piece="pillar" />
                {!isPhone ? (
                  <div className={styles.artNote}>
                    <Mark kind="arrowRight" className={styles.dutyArrow} delay={2700} />
                    <HandwrittenNote
                      className={`${styles.whisper} ${styles.dutyWhisper}`}
                      armed={is("duty")}
                      delay={2100}
                      tilt={-1.4}
                    >
                      {"knowledge above, earth beneath: one sought, one held, neither forsaken"}
                    </HandwrittenNote>
                  </div>
                ) : null}
              </div>
              <div className={`${styles.entry} ${styles.dutyEntry}`}>
                <Reveal className={styles.kicker} delay={d(0, 480)}>
                  iii. &nbsp;What we owe them
                </Reveal>
                <HandwrittenNote
                  as="h2"
                  className={styles.title}
                  armed={is("duty")}
                  delay={d(150, 560)}
                >
                  {"Four pillars owed to\u00a0the\u00a0dead."}
                </HandwrittenNote>
                <Mark kind="underline" className={styles.titleRule} delay={d(1300, 1050)} />
                <Reveal className={styles.passage} delay={d(650, 1200)}>
                  The Task does not stay an idea. It stands on four pillars:
                  what the living owe the dead, and the unborn after them. The
                  work begins in our own generation.
                </Reveal>
              </div>

              <ol className={styles.labors}>
                {[
                  {
                    n: "01",
                    title: "Keep the dead",
                    body: "Do not leave the dead to decay and walk away. Hold them in trust. Keep them so that return remains possible. If no one keeps them, nothing will remain to restore.",
                  },
                  {
                    n: "02",
                    title: "Record every life",
                    body: "Build an archive of persons: letters, remains, records, and whatever later research will need. Gather it now, while it still exists. No life is to be reduced to oblivion.",
                  },
                  {
                    n: "03",
                    title: "Pursue the science",
                    body: "Prayer without work leaves the prayer half spoken. The laboratory belongs to the same duty as the altar. First preserve, then repair, then revive.",
                  },
                  {
                    n: "04",
                    title: "Make room",
                    body: "A restored humanity will need more than the Earth can hold. Bring nature under intelligent and moral dominion here, then carry that work outward. Every person who returns will need a place to stand.",
                  },
                ].map((labor, i) => (
                  <li key={labor.n} className={styles.labor}>
                    <Mark
                      kind="tick"
                      className={styles.laborTick}
                      delay={d(900, 1450) + i * 260}
                    />
                    <Reveal
                      as="div"
                      className={styles.laborNum}
                      delay={d(800, 1400) + i * 260}
                    >
                      {labor.n}
                    </Reveal>
                    <HandwrittenNote
                      as="h3"
                      className={styles.laborTitle}
                      armed={is("duty")}
                      delay={d(900, 1450) + i * 260}
                    >
                      {labor.title}
                    </HandwrittenNote>
                    <Reveal
                      className={styles.laborBody}
                      delay={d(1100, 1650) + i * 260}
                    >
                      {labor.body}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* iv. FIRST BUILDING: facts orbit the tower, entry right */}
          <section {...chapterProps("building", "The first building", styles.building)}>
            <div className={styles.frame}>
              <div className={styles.buildingStage}>
                <ChapterArt piece="tower" />
                {!isPhone ? (
                  <div className={styles.facts}>
                    {[
                      { text: "$1-3M to acquire & restore", tilt: -1.8 },
                      { text: "archive & lab from the outset", tilt: 1.2 },
                      { text: "consecrated ground. a church", tilt: -1 },
                    ].map((fact, i) => (
                      <div key={fact.text} className={styles.fact}>
                        <HandwrittenNote
                          className={styles.whisper}
                          armed={is("building")}
                          delay={1500 + i * 450}
                          tilt={fact.tilt}
                        >
                          {fact.text}
                        </HandwrittenNote>
                        <Mark
                          kind="arrowRight"
                          className={styles.factArrow}
                          delay={2000 + i * 450}
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className={`${styles.entry} ${styles.buildingEntry}`}>
                <Reveal className={styles.kicker} delay={d(0, 1100)}>
                  iv. &nbsp;Where the work begins
                </Reveal>
                <HandwrittenNote
                  as="h2"
                  className={styles.title}
                  armed={is("building")}
                  delay={d(150, 1200)}
                >
                  The work begins with one building.
                </HandwrittenNote>
                <Mark kind="underline" className={styles.titleRule} delay={d(1400, 1750)} />
                <Reveal className={styles.passage} delay={d(650, 1900)}>
                  The full temple-museum may take generations. Descendants may
                  finish what we begin. Still the Task is real work set before
                  us now: buy the first building, restore it, bring the dead
                  within its walls, and open the laboratory. We do not wait for
                  a more convenient century.
                </Reveal>
                <Reveal className={styles.passage} delay={d(850, 2150)}>
                  Begin with what a hand can touch: a deed, a door, rooms for
                  keeping the dead, and one research bay. That first foothold of
                  the Temple of Divine Wisdom is where the Common Task becomes
                  material, not metaphor.
                </Reveal>
              </div>
            </div>
          </section>

          {/* v. CONTACT: battlement crowning a quiet invitation */}
          <section {...chapterProps("contact", "Come to work", styles.contact)}>
            <div className={styles.frame}>
              <ChapterArt piece="battlement" />
              {!isPhone ? (
                <div className={styles.artNote}>
                  <HandwrittenNote
                    className={`${styles.whisper} ${styles.contactWhisper}`}
                    armed={is("contact")}
                    delay={d(2300, 160)}
                    tilt={-1.2}
                  >
                    they have waited long enough
                  </HandwrittenNote>
                </div>
              ) : null}
              <div className={`${styles.entry} ${styles.contactEntry}`}>
                <Reveal className={styles.kicker} delay={d(0, 420)}>
                  v. &nbsp;Come to work
                </Reveal>
                <HandwrittenNote
                  as="h2"
                  className={styles.title}
                  armed={is("contact")}
                  delay={d(150, 500)}
                >
                  Remember whom you have lost, and come to work.
                </HandwrittenNote>
                <Mark kind="underline" className={styles.titleRule} delay={d(1200, 1000)} />
                <Reveal className={styles.passage} delay={d(600, 1150)}>
                  The Task is already under way. It has room for people who know
                  building, law, capital, or how to preserve the body against
                  decay. If all you bring is conviction, come to work all the
                  same. Step into what is already being raised.
                </Reveal>
                <Reveal className={styles.passage} delay={d(800, 1400)}>
                  Love was never meant to end at the graveside. The Common Task
                  is what that love becomes when it will not stop: real work,
                  set before the living, owed to the dead.
                </Reveal>
              </div>
              <div className={styles.contactNote}>
                <Mark kind="asterisk" className={styles.asterisk} delay={d(1300, 1700)} />
                <Reveal className={styles.formReveal} delay={d(1200, 1650)}>
                  <ContactForm />
                </Reveal>
              </div>
            </div>
          </section>
        </div>
      </div>

      <SheetFooter />
      <PageCorner chapter={chapter} onTurn={goToNextChapter} />
    </main>
  );
}
