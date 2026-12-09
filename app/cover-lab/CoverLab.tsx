"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import styles from "./cover-lab.module.css";

type PieceId =
  | "elevation"
  | "floorPlan"
  | "pillar"
  | "tower"
  | "battlement"
  | "window";

type CaptionId = "task" | "museum" | "duty" | "building" | "contact";

type PairId = CaptionId | "window";

/** One study: drawing + its caption, moved/resized together. */
type PairBox = {
  left: number;
  top: number;
  width?: number;
  height?: number;
};

type Layout = {
  pairs: Record<PairId, PairBox>;
  hero: PairBox;
  scrollCue: { left: number; top: number };
};

type ItemKey = `pair:${PairId}` | "hero" | "scrollCue";

const STORAGE_KEY = "tdw-cover-phone-pairs-v1";

const PAIRS: {
  id: PairId;
  piece: PieceId;
  caption: CaptionId | null;
  label: string | null;
  sizeBy: "width" | "height";
}[] = [
  {
    id: "task",
    piece: "elevation",
    caption: "task",
    label: "i. the Common Task",
    sizeBy: "height",
  },
  {
    id: "museum",
    piece: "floorPlan",
    caption: "museum",
    label: "ii. the temple-museum",
    sizeBy: "width",
  },
  {
    id: "duty",
    piece: "pillar",
    caption: "duty",
    label: "iii. the four pillars",
    sizeBy: "height",
  },
  {
    id: "building",
    piece: "tower",
    caption: "building",
    label: "iv. the first building",
    sizeBy: "height",
  },
  {
    id: "contact",
    piece: "battlement",
    caption: "contact",
    label: "v. come to work",
    sizeBy: "width",
  },
  {
    id: "window",
    piece: "window",
    caption: null,
    label: null,
    sizeBy: "height",
  },
];

const DEFAULT: Layout = {
  pairs: {
    task: { left: 4, top: 10, height: 40 },
    museum: { left: 48, top: 8, width: 46 },
    contact: { left: 50, top: 30, width: 42 },
    building: { left: 40, top: 42, height: 28 },
    duty: { left: 70, top: 40, height: 32 },
    window: { left: 78, top: 62, height: 22 },
  },
  hero: { left: 52, top: 2, width: 44 },
  scrollCue: { left: 70, top: 90 },
};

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

const CAP_CLASS: Record<CaptionId, string> = {
  task: "capTask",
  museum: "capMuseum",
  duty: "capDuty",
  building: "capBuilding",
  contact: "capContact",
};

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function load(): Layout {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT;
    const parsed = JSON.parse(raw) as Layout;
    return {
      pairs: { ...DEFAULT.pairs, ...parsed.pairs },
      hero: { ...DEFAULT.hero, ...parsed.hero },
      scrollCue: { ...DEFAULT.scrollCue, ...parsed.scrollCue },
    };
  } catch {
    return DEFAULT;
  }
}

function save(layout: Layout) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
  } catch {
    /* ignore */
  }
}

function toCss(layout: Layout, board: HTMLElement | null): string {
  const lines: string[] = ["/* Phone cover pairs — from /cover-lab */"];
  const boardRect = board?.getBoundingClientRect();

  for (const meta of PAIRS) {
    const box = layout.pairs[meta.id];
    const size =
      meta.sizeBy === "height"
        ? `height: ${round1(box.height ?? 30)}%;`
        : `width: ${round1(box.width ?? 30)}%;`;
    lines.push(
      `  .artStage[data-focus="cover"] .piece[data-piece="${meta.piece}"] { left: ${round1(box.left)}%; top: ${round1(box.top)}%; ${size} }`,
    );
    if (meta.caption && board && boardRect && boardRect.width > 0) {
      const pairEl = board.querySelector(`[data-pair="${meta.id}"]`);
      const labelEl = pairEl?.querySelector(`.${styles.label}`);
      if (labelEl) {
        const lr = labelEl.getBoundingClientRect();
        const left = ((lr.left + lr.width / 2 - boardRect.left) / boardRect.width) * 100;
        const top = ((lr.top - boardRect.top) / boardRect.height) * 100;
        lines.push(
          `  .cover .${CAP_CLASS[meta.caption]} { left: ${round1(left)}%; top: ${round1(top)}%; }`,
        );
      }
    }
  }
  lines.push(
    `  .coverHero { left: ${round1(layout.hero.left)}%; top: ${round1(layout.hero.top)}%; width: ${round1(layout.hero.width ?? 19)}%; }`,
  );
  lines.push(
    `  .cover .scrollCueSlot { left: ${round1(layout.scrollCue.left)}%; top: ${round1(layout.scrollCue.top)}%; }`,
  );
  return lines.join("\n");
}

export function CoverLab() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const layoutRef = useRef<Layout>(DEFAULT);
  const [layout, setLayout] = useState<Layout>(DEFAULT);
  const [selected, setSelected] = useState<ItemKey | null>(null);
  const [copied, setCopied] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initial = load();
    layoutRef.current = initial;
    setLayout(initial);
    setReady(true);
  }, []);

  const update = useCallback((next: Layout) => {
    layoutRef.current = next;
    setLayout(next);
    save(next);
  }, []);

  const onDrag = useCallback(
    (
      key: ItemKey,
      mode: "move" | "resize",
      e: {
        preventDefault: () => void;
        stopPropagation: () => void;
        clientX: number;
        clientY: number;
        pointerId?: number;
        currentTarget: EventTarget;
        button?: number;
      },
    ) => {
      if (typeof e.button === "number" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const board = boardRef.current;
      if (!board) return;
      const rect = board.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;

      const pointerId = e.pointerId ?? 1;
      const startX = e.clientX;
      const startY = e.clientY;
      setSelected(key);

      const startPair =
        key.startsWith("pair:")
          ? { ...layoutRef.current.pairs[key.slice(5) as PairId] }
          : key === "hero"
            ? { ...layoutRef.current.hero }
            : { ...layoutRef.current.scrollCue };

      const target = e.currentTarget as HTMLElement;
      try {
        if (e.pointerId != null) target.setPointerCapture(pointerId);
      } catch {
        /* ignore */
      }

      const meta =
        key.startsWith("pair:")
          ? PAIRS.find((p) => p.id === (key.slice(5) as PairId))
          : null;

      const apply = (clientX: number, clientY: number) => {
        const dx = ((clientX - startX) / rect.width) * 100;
        const dy = ((clientY - startY) / rect.height) * 100;
        const prev = layoutRef.current;

        if (key === "scrollCue") {
          update({
            ...prev,
            scrollCue: {
              left: round1(clamp(startPair.left + dx, -20, 120)),
              top: round1(clamp(startPair.top + dy, -10, 110)),
            },
          });
          return;
        }

        if (mode === "move") {
          const nextBox: PairBox = {
            ...startPair,
            left: round1(clamp(startPair.left + dx, -25, 110)),
            top: round1(clamp(startPair.top + dy, -15, 110)),
          };
          if (key === "hero") {
            update({ ...prev, hero: nextBox });
          } else {
            const id = key.slice(5) as PairId;
            update({
              ...prev,
              pairs: { ...prev.pairs, [id]: nextBox },
            });
          }
          return;
        }

        // resize
        if (key === "hero") {
          update({
            ...prev,
            hero: {
              ...startPair,
              width: round1(clamp((startPair.width ?? 19) + dx, 10, 70)),
            },
          });
          return;
        }

        if (!meta) return;
        const id = meta.id;
        const nextBox: PairBox =
          meta.sizeBy === "width"
            ? {
                ...startPair,
                width: round1(clamp((startPair.width ?? 30) + dx, 10, 90)),
              }
            : {
                ...startPair,
                height: round1(clamp((startPair.height ?? 30) + dy, 12, 90)),
              };
        update({
          ...prev,
          pairs: { ...prev.pairs, [id]: nextBox },
        });
      };

      const onPointerMove = (ev: PointerEvent) => {
        if (ev.pointerId !== pointerId) return;
        apply(ev.clientX, ev.clientY);
      };
      const onMouseMove = (ev: MouseEvent) => {
        if (ev.buttons === 0) return;
        apply(ev.clientX, ev.clientY);
      };
      const onTouchMove = (ev: TouchEvent) => {
        if (!ev.touches[0]) return;
        ev.preventDefault();
        apply(ev.touches[0].clientX, ev.touches[0].clientY);
      };

      const end = () => {
        try {
          target.releasePointerCapture(pointerId);
        } catch {
          /* ignore */
        }
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", end);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", end);
        window.removeEventListener("touchcancel", end);
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", end);
      window.addEventListener("pointercancel", end);
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", end);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", end);
      window.addEventListener("touchcancel", end);
    },
    [update],
  );

  const copyCss = async () => {
    const css = toCss(layoutRef.current, boardRef.current);
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copy this CSS:", css);
    }
  };

  const reset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    update(DEFAULT);
    setSelected(null);
  };

  if (!ready) return <main className={styles.page} />;

  return (
    <main className={styles.page}>
      <p className={styles.note}>
        Each drawing + its label move together · corner resizes
      </p>

      <div className={styles.board} ref={boardRef}>
        {PAIRS.map((meta) => {
          const { src, ink, ratio } = PIECES[meta.piece];
          const [x, y, w, h] = ink;
          const box = layout.pairs[meta.id];
          const key: ItemKey = `pair:${meta.id}`;
          const selectedHere = selected === key;
          const [numeral, ...rest] = (meta.label ?? "").split(" ");

          const pairStyle: CSSProperties = {
            left: `${box.left}%`,
            top: `${box.top}%`,
            ...(meta.sizeBy === "height"
              ? { height: `${box.height}%`, width: "auto" }
              : { width: `${box.width}%`, height: "auto" }),
            zIndex: selectedHere ? 50 : 5,
          };

          return (
            <div
              key={meta.id}
              className={[styles.pair, selectedHere ? styles.pairSelected : ""]
                .filter(Boolean)
                .join(" ")}
              data-pair={meta.id}
              data-size={meta.sizeBy}
              style={pairStyle}
              onPointerDown={(e) => onDrag(key, "move", e)}
            >
              <div
                className={styles.piece}
                style={
                  {
                    "--ar": ratio,
                    "--ix": x,
                    "--iy": y,
                    "--iw": w,
                    "--ih": h,
                  } as CSSProperties
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.pieceImg}
                  src={src}
                  alt=""
                  draggable={false}
                />
              </div>

              {meta.label ? (
                <p className={styles.label}>
                  <span className={styles.numeral}>{numeral}</span>
                  {rest.join(" ")}
                </p>
              ) : null}

              <button
                type="button"
                className={styles.resize}
                aria-label={`Resize ${meta.id}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  onDrag(key, "resize", e);
                }}
              />
            </div>
          );
        })}

        <div
          className={[
            styles.hero,
            selected === "hero" ? styles.heroSelected : "",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{
            left: `${layout.hero.left}%`,
            top: `${layout.hero.top}%`,
            width: `${layout.hero.width}%`,
            zIndex: selected === "hero" ? 50 : 20,
          }}
          onPointerDown={(e) => onDrag("hero", "move", e)}
        >
          resurrection starts here
          <button
            type="button"
            className={styles.resize}
            aria-label="Resize hero"
            onPointerDown={(e) => {
              e.stopPropagation();
              onDrag("hero", "resize", e);
            }}
          />
        </div>

        <p
          className={[
            styles.cue,
            selected === "scrollCue" ? styles.cueSelected : "",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{
            left: `${layout.scrollCue.left}%`,
            top: `${layout.scrollCue.top}%`,
            transform: "translateX(-50%)",
            zIndex: selected === "scrollCue" ? 50 : 20,
          }}
          onPointerDown={(e) => onDrag("scrollCue", "move", e)}
        >
          turn the page →
        </p>
      </div>

      <div className={styles.bar}>
        <span className={styles.hint}>
          {selected
            ? selected.replace("pair:", "study · ")
            : "drag a study (image + label)"}
        </span>
        <button type="button" className={styles.btn} onClick={copyCss}>
          {copied ? "Copied" : "Copy CSS"}
        </button>
        <button type="button" className={styles.btn} onClick={reset}>
          Reset
        </button>
      </div>
    </main>
  );
}
