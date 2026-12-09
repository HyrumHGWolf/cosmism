"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./simple-lab.module.css";

type Id =
  | "task"
  | "museum"
  | "duty"
  | "building"
  | "contact"
  | "window"
  | "hero"
  | "cue";

type Pos = { x: number; y: number; w: number; h: number };

const STORAGE = "tdw-simple-lab-v1";

const DEFAULT: Record<Id, Pos> = {
  task: { x: 2, y: 8, w: 36, h: 42 },
  museum: { x: 42, y: 6, w: 52, h: 22 },
  contact: { x: 48, y: 30, w: 46, h: 14 },
  building: { x: 38, y: 46, w: 22, h: 28 },
  duty: { x: 64, y: 44, w: 18, h: 34 },
  window: { x: 78, y: 62, w: 18, h: 24 },
  hero: { x: 48, y: 2, w: 46, h: 8 },
  cue: { x: 55, y: 88, w: 36, h: 6 },
};

const ITEMS: {
  id: Id;
  src?: string;
  label?: string;
  text?: string;
}[] = [
  { id: "task", src: "/images/tdw/elevation.png?v=9", label: "i. the Common Task" },
  { id: "museum", src: "/images/tdw/floorplan.png?v=13", label: "ii. the temple-museum" },
  { id: "contact", src: "/images/tdw/battlement.png?v=8", label: "v. come to work" },
  { id: "building", src: "/images/tdw/tower.png?v=8", label: "iv. the first building" },
  { id: "duty", src: "/images/tdw/pillar.png?v=8", label: "iii. the four pillars" },
  { id: "window", src: "/images/tdw/window.png?v=8" },
  { id: "hero", text: "resurrection starts here" },
  { id: "cue", text: "turn the page →" },
];

function load(): Record<Id, Pos> {
  try {
    const raw = localStorage.getItem(STORAGE);
    if (!raw) return { ...DEFAULT };
    return { ...DEFAULT, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT };
  }
}

function save(next: Record<Id, Pos>) {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

function round(n: number) {
  return Math.round(n * 10) / 10;
}

export function SimpleLab() {
  const boardRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<Record<Id, Pos>>(DEFAULT);
  const [pos, setPos] = useState<Record<Id, Pos>>(DEFAULT);
  const [active, setActive] = useState<Id | null>(null);
  const [copied, setCopied] = useState(false);
  const drag = useRef<{
    id: Id;
    mode: "move" | "resize";
    pointerId: number;
    startX: number;
    startY: number;
    orig: Pos;
  } | null>(null);

  useEffect(() => {
    const initial = load();
    posRef.current = initial;
    setPos(initial);
  }, []);

  const measureH = (id: Id, boardH: number) => {
    const el = boardRef.current?.querySelector(
      `[data-lab-id="${id}"]`,
    ) as HTMLElement | null;
    if (!el || boardH < 1) return null;
    return round((el.getBoundingClientRect().height / boardH) * 100);
  };

  const applyDrag = (clientX: number, clientY: number) => {
    const d = drag.current;
    const board = boardRef.current;
    if (!d || !board) return;
    const r = board.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return;
    const dx = ((clientX - d.startX) / r.width) * 100;
    const dy = ((clientY - d.startY) / r.height) * 100;

    const nextPos =
      d.mode === "resize"
        ? {
            ...d.orig,
            w: round(Math.max(8, d.orig.w + dx)),
            h: d.orig.h,
          }
        : {
            ...d.orig,
            x: round(d.orig.x + dx),
            y: round(d.orig.y + dy),
          };

    const next = { ...posRef.current, [d.id]: nextPos };
    posRef.current = next;
    setPos(next);
  };

  const onPointerDown = (
    id: Id,
    mode: "move" | "resize",
    e: React.PointerEvent<HTMLElement>,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setActive(id);
    drag.current = {
      id,
      mode,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      orig: { ...posRef.current[id] },
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    applyDrag(e.clientX, e.clientY);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    const board = boardRef.current;
    if (board && d.mode === "resize") {
      const h = measureH(d.id, board.getBoundingClientRect().height);
      if (h != null) {
        const next = {
          ...posRef.current,
          [d.id]: { ...posRef.current[d.id], h },
        };
        posRef.current = next;
        setPos(next);
      }
    }
    save(posRef.current);
    drag.current = null;
  };

  const copy = async () => {
    const p = posRef.current;
    const css = `/* from /cover-lab */
  .artStage[data-focus="cover"] .piece[data-piece="elevation"] { left: ${p.task.x}%; top: ${p.task.y}%; height: ${p.task.h}%; }
  .artStage[data-focus="cover"] .piece[data-piece="floorPlan"] { left: ${p.museum.x}%; top: ${p.museum.y}%; width: ${p.museum.w}%; }
  .artStage[data-focus="cover"] .piece[data-piece="battlement"] { left: ${p.contact.x}%; top: ${p.contact.y}%; width: ${p.contact.w}%; }
  .artStage[data-focus="cover"] .piece[data-piece="tower"] { left: ${p.building.x}%; top: ${p.building.y}%; height: ${p.building.h}%; }
  .artStage[data-focus="cover"] .piece[data-piece="pillar"] { left: ${p.duty.x}%; top: ${p.duty.y}%; height: ${p.duty.h}%; }
  .artStage[data-focus="cover"] .piece[data-piece="window"] { left: ${p.window.x}%; top: ${p.window.y}%; height: ${p.window.h}%; }
  .coverHero { left: ${p.hero.x}%; top: ${p.hero.y}%; width: ${p.hero.w}%; }
  .cover .capTask { left: ${round(p.task.x + p.task.w / 2)}%; top: ${round(p.task.y + p.task.h + 1)}%; }
  .cover .capMuseum { left: ${round(p.museum.x + p.museum.w / 2)}%; top: ${round(p.museum.y + p.museum.h + 1)}%; }
  .cover .capDuty { left: ${round(p.duty.x + p.duty.w / 2)}%; top: ${round(p.duty.y + p.duty.h + 1)}%; }
  .cover .capBuilding { left: ${round(p.building.x + p.building.w / 2)}%; top: ${round(p.building.y + p.building.h + 1)}%; }
  .cover .capContact { left: ${round(p.contact.x + p.contact.w / 2)}%; top: ${round(p.contact.y + p.contact.h + 1)}%; }
  .cover .scrollCueSlot { left: ${round(p.cue.x + p.cue.w / 2)}%; top: ${p.cue.y}%; }`;
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copy CSS:", css);
    }
  };

  const reset = () => {
    posRef.current = { ...DEFAULT };
    setPos({ ...DEFAULT });
    setActive(null);
    drag.current = null;
    localStorage.removeItem(STORAGE);
  };

  const moveProps = (id: Id) => ({
    onPointerDown: (e: React.PointerEvent<HTMLElement>) =>
      onPointerDown(id, "move", e),
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  });

  return (
    <div className={styles.page}>
      <div className={styles.board} ref={boardRef}>
        {ITEMS.map((item) => {
          const p = pos[item.id];
          if (item.src) {
            return (
              <div
                key={item.id}
                className={`${styles.item} ${active === item.id ? styles.itemDragging : ""}`}
                data-lab-id={item.id}
                style={{
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: `${p.w}%`,
                  zIndex: active === item.id ? 100 : 1,
                }}
                {...moveProps(item.id)}
              >
                <div className={styles.imgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.img}
                    src={item.src}
                    alt=""
                    draggable={false}
                  />
                </div>
                {item.label ? (
                  <p className={styles.caption}>{item.label}</p>
                ) : null}
                <button
                  type="button"
                  className={styles.handle}
                  aria-label={`Resize ${item.id}`}
                  onPointerDown={(e) => onPointerDown(item.id, "resize", e)}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                />
              </div>
            );
          }

          return (
            <p
              key={item.id}
              className={`${styles.solo} ${active === item.id ? styles.soloDragging : ""}`}
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                zIndex: active === item.id ? 100 : 2,
              }}
              {...moveProps(item.id)}
            >
              {item.text}
            </p>
          );
        })}
      </div>

      <div className={styles.bar}>
        <span>{active ?? "drag an image"}</span>
        <button type="button" onClick={copy}>
          {copied ? "Copied" : "Copy CSS"}
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
