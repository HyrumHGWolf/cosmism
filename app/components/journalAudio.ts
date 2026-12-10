"use client";

import {
  useEffect,
  type FocusEventHandler,
  type PointerEventHandler,
} from "react";

/**
 * Every journal sound level lives here. `master` scales the whole bus; the
 * rest are peak gains for each sound before the master.
 */
export const JOURNAL_VOLUME = {
  master: 0.7,
  /** Quick pencil scratch when an ink link is hovered or focused. */
  scribble: 0.5,
  /** The pen while a handwritten note writes itself in. */
  write: 0.22,
  /** One page turning over between chapters. */
  flip: 0.6,
  /** Partial peel when hovering the page-corner cue. */
  peel: 0.38,
};

/** Hovers closer together than this are ignored rather than layered. */
const SCRIBBLE_GAP = 0.11;
/** Hovers within this window of the last one come out lighter. */
const SCRIBBLE_RUSH = 0.5;
const FLIP_GAP = 0.25;
const PEEL_GAP = 0.45;

let ctx: AudioContext | null = null;
let bus: GainNode | null = null;
/** Graphite on paper tooth; doubles as the crackle of a turning sheet. */
let grain: AudioBuffer | null = null;
/** Plain noise, shaped into the air a page pushes as it swings over. */
let air: AudioBuffer | null = null;
/** Real paper page-turn sample (public/sounds/page-turn.mp3). */
let pageTurn: AudioBuffer | null = null;
/** Short leading edge of a turn (public/sounds/page-peel.mp3). */
let pagePeel: AudioBuffer | null = null;
let pageTurnLoading: Promise<void> | null = null;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Sound stays on unless the page is hidden or the browser refuses AudioContext.
 * (Reduced-motion should quiet animation, not mute the journal.)
 */
function audioAllowed() {
  return typeof window !== "undefined" && !document.hidden && "AudioContext" in window;
}

function makeGrain(ac: BaseAudioContext) {
  const rate = ac.sampleRate;
  const buffer = ac.createBuffer(1, rate * 2, rate);
  const data = buffer.getChannelData(0);
  const hold = Math.round(rate / 70);
  const smooth = 1 - Math.exp(-1 / (0.005 * rate));
  const fibreDecay = Math.exp(-1 / (0.0008 * rate));
  const fibreOdds = 70 / rate;
  let tooth = 0.6;
  let target = 0.6;
  let fibre = 0;
  let peak = 0;
  for (let i = 0; i < data.length; i++) {
    if (i % hold === 0) target = rand(0.3, 1);
    tooth += (target - tooth) * smooth;
    if (Math.random() < fibreOdds) fibre = rand(0.6, 1.4);
    fibre *= fibreDecay;
    const sample = (Math.random() * 2 - 1) * (tooth + fibre);
    data[i] = sample;
    peak = Math.max(peak, Math.abs(sample));
  }
  for (let i = 0; i < data.length; i++) data[i] /= peak;
  return buffer;
}

function makeAir(ac: BaseAudioContext) {
  const rate = ac.sampleRate;
  const buffer = ac.createBuffer(1, rate, rate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

function wake() {
  if (!audioAllowed()) return;
  if (!ctx) {
    ctx = new AudioContext({ latencyHint: "interactive" });
    bus = ctx.createGain();
    bus.gain.value = JOURNAL_VOLUME.master;
    // Paper never sounds brighter than this; it keeps the noise from hissing.
    const soften = ctx.createBiquadFilter();
    soften.type = "lowpass";
    soften.frequency.value = 8500;
    soften.Q.value = 0.5;
    bus.connect(soften).connect(ctx.destination);
    grain = makeGrain(ctx);
    air = makeAir(ctx);
    void loadPageSamples(ctx);
  }
  if (ctx.state !== "running") {
    void ctx.resume().catch(() => {});
  }
}

async function loadPageSamples(ac: AudioContext) {
  if (pageTurnLoading) return pageTurnLoading;
  if (pageTurn && pagePeel) return;
  pageTurnLoading = (async () => {
    const loadOne = async (url: string) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return null;
        const raw = await res.arrayBuffer();
        return await ac.decodeAudioData(raw.slice(0));
      } catch {
        return null;
      }
    };
    const [turn, peel] = await Promise.all([
      pageTurn ? Promise.resolve(pageTurn) : loadOne("/sounds/page-turn.mp3?v=3"),
      pagePeel ? Promise.resolve(pagePeel) : loadOne("/sounds/page-peel.mp3?v=3"),
    ]);
    if (turn) pageTurn = turn;
    if (peel) pagePeel = peel;
    pageTurnLoading = null;
  })();
  return pageTurnLoading;
}

/** @deprecated alias — samples load together now */
const loadPageTurn = loadPageSamples;

/** The running context, or null while locked / hidden / not yet unlocked. */
function ready() {
  if (!audioAllowed()) return null;
  // After any prior gesture, keep trying to create/resume the context.
  if (navigator.userActivation?.hasBeenActive || ctx) wake();
  return ctx?.state === "running" ? ctx : null;
}

function filter(
  ac: BaseAudioContext,
  type: BiquadFilterType,
  frequency: number,
  q: number,
) {
  const node = ac.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = q;
  return node;
}

/** Gain node whose level follows `points` ([time, value]) linearly. */
function envelope(ac: BaseAudioContext, points: [number, number][]) {
  const node = ac.createGain();
  const [[t0, v0], ...rest] = points;
  node.gain.setValueAtTime(v0, t0);
  for (const [t, v] of rest) node.gain.linearRampToValueAtTime(v, t);
  return node;
}

/** Plays a random stretch of `buffer` through `chain` into the bus. */
function play(
  ac: AudioContext,
  buffer: AudioBuffer,
  chain: AudioNode[],
  start: number,
  stop: number,
  rate = 1,
) {
  const source = ac.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = rate;
  let tail: AudioNode = source;
  for (const node of chain) tail = tail.connect(node);
  tail.connect(bus!);
  const span = (stop - start) * rate;
  source.start(start, rand(0, Math.max(0, buffer.duration - span - 0.05)));
  source.stop(stop);
  source.onended = () => tail.disconnect();
  return source;
}

function fadeOut(param: AudioParam, at: number, time = 0.015) {
  if ("cancelAndHoldAtTime" in param) param.cancelAndHoldAtTime(at);
  else (param as AudioParam).cancelScheduledValues(at);
  param.setTargetAtTime(0, at, time);
}

// ── Scribble: one short pencil stroke per hover ─────────────────────

let lastScribble = -1;
let scribbling: { source: AudioBufferSourceNode; level: GainNode } | null =
  null;

function scribble(weight = 1) {
  wake();
  const ac = ready();
  if (!ac || !grain) return;
  const now = ac.currentTime;
  const since = now - lastScribble;
  if (since < SCRIBBLE_GAP) return;
  lastScribble = now;

  if (scribbling) {
    fadeOut(scribbling.level.gain, now, 0.01);
    scribbling.source.stop(now + 0.06);
  }

  const t = now + 0.004;
  const len = rand(0.12, 0.17);
  const peak =
    JOURNAL_VOLUME.scribble * weight * (since < SCRIBBLE_RUSH ? 0.6 : 1);
  const hz = rand(2600, 3600);
  const tone = filter(ac, "bandpass", hz, 0.8);
  tone.frequency.setValueAtTime(hz, t);
  tone.frequency.linearRampToValueAtTime(hz * rand(1.15, 1.4), t + len);
  // A quick zig: down-stroke, a dip where the pencil turns, a lighter return.
  const level = envelope(ac, [
    [t, 0],
    [t + 0.012, peak],
    [t + len * 0.5, peak * 0.7],
    [t + len * 0.56, peak * 0.22],
    [t + len * 0.64, peak * rand(0.6, 0.85)],
    [t + len, 0],
  ]);
  const source = play(
    ac,
    grain,
    [filter(ac, "highpass", 1100, 0.7), tone, level],
    t,
    t + len + 0.02,
    rand(0.9, 1.12),
  );
  const voice = { source, level };
  scribbling = voice;
  source.addEventListener("ended", () => {
    if (scribbling === voice) scribbling = null;
  });
}

// ── Write: one shared pen, extended (never layered) by each note ────

type Pen = {
  source: AudioBufferSourceNode;
  tone: BiquadFilterNode;
  level: GainNode;
  /** Context time the last scheduled stroke lifts off. */
  until: number;
};

const PEN_TAIL = 0.1;
let pen: Pen | null = null;
const writing = new Set<{ end: number }>();

function startPen(ac: AudioContext, at: number): Pen {
  const tone = filter(ac, "bandpass", 3000, 0.9);
  const level = ac.createGain();
  level.gain.value = 0;
  const source = ac.createBufferSource();
  source.buffer = grain;
  source.loop = true;
  source.playbackRate.value = rand(0.95, 1.05);
  source
    .connect(filter(ac, "highpass", 900, 0.7))
    .connect(tone)
    .connect(level)
    .connect(bus!);
  source.start(at, rand(0, 1.5));
  const next: Pen = { source, tone, level, until: at };
  source.onended = () => {
    level.disconnect();
    if (pen === next) pen = null;
  };
  pen = next;
  return next;
}

/** Letter strokes with pen-lifts between them, from `from` to `to`. */
function strokes(p: Pen, from: number, to: number) {
  const gain = p.level.gain;
  const hz = p.tone.frequency;
  let t = from;
  while (to - t > 0.05) {
    const len = Math.min(rand(0.05, 0.13), to - t);
    const peak = JOURNAL_VOLUME.write * rand(0.55, 1);
    gain.setValueAtTime(0, t);
    gain.linearRampToValueAtTime(peak, t + 0.01);
    gain.linearRampToValueAtTime(peak * rand(0.5, 0.85), t + len * 0.75);
    gain.linearRampToValueAtTime(0, t + len);
    const pitch = rand(2300, 3800);
    hz.setValueAtTime(pitch, t);
    hz.linearRampToValueAtTime(pitch * rand(0.8, 1.25), t + len);
    t += len + rand(0.012, 0.045);
  }
  p.until = Math.max(p.until, t);
  p.source.stop(p.until + PEN_TAIL);
}

/**
 * Pencil sound for `ms` of handwriting. Returns a stop function; calling it
 * after the writing has finished is a no-op.
 */
function write(ms: number): () => void {
  wake();
  const ac = ready();
  if (!ac || !grain) return () => {};
  const now = ac.currentTime;
  const job = { end: now + ms / 1000 };
  writing.add(job);

  const alive = pen && pen.until + PEN_TAIL > now + 0.02;
  const p = alive ? pen! : startPen(ac, now);
  if (job.end > p.until) strokes(p, Math.max(now + 0.01, p.until), job.end);

  return () => {
    writing.delete(job);
    const t = ac.currentTime;
    if (job.end <= t || pen !== p) return;
    // Lift the pen, then keep writing only what other notes still need.
    fadeOut(p.level.gain, t);
    p.tone.frequency.cancelScheduledValues(t);
    p.until = t;
    let rest = 0;
    for (const other of writing) rest = Math.max(rest, other.end);
    if (rest > t + 0.12) strokes(p, t + 0.06, rest);
    else p.source.stop(t + PEN_TAIL);
  };
}

// ── Flip: real paper page-turn sample (synth fallback) ──────────────

let lastFlip = -1;

function flip() {
  wake();
  const ac = ready();
  if (!ac) return;
  const now = ac.currentTime;
  if (now - lastFlip < FLIP_GAP) return;
  lastFlip = now;
  // Kill anything already sounding; later scribbles/writes may still start.
  silenceOthers(now);

  void loadPageSamples(ac).then(() => {
    wake();
    const live = ready();
    if (!live) return;
    // In case peel/write started while the sample was still loading.
    silenceOthers(live.currentTime);
    if (pageTurn) {
      playSampleFlip(live);
      return;
    }
    if (grain && air) playSynthFlip(live);
  });
}

let lastPeel = -1;
let peeling: { source: AudioBufferSourceNode; level: GainNode } | null = null;

/**
 * Cut off scribble / write / peel that are already sounding. Called when a
 * page-turn begins. Sounds that start *after* the flip is underway are fine.
 */
function silenceOthers(at: number) {
  if (scribbling) {
    try {
      fadeOut(scribbling.level.gain, at, 0.012);
      scribbling.source.stop(at + 0.04);
    } catch {}
    scribbling = null;
  }
  if (peeling) {
    try {
      fadeOut(peeling.level.gain, at, 0.012);
      peeling.source.stop(at + 0.04);
    } catch {}
    peeling = null;
  }
  if (pen) {
    const p = pen;
    writing.clear();
    try {
      fadeOut(p.level.gain, at, 0.012);
      p.tone.frequency.cancelScheduledValues(at);
      p.until = at;
      p.source.stop(at + 0.05);
    } catch {}
    pen = null;
  }
}

/** Corner hover: just the start of a turn, not the full flap. */
function peel() {
  wake();
  const ac = ready();
  if (!ac) return;
  const now = ac.currentTime;
  if (now - lastPeel < PEEL_GAP) return;
  if (now - lastFlip < FLIP_GAP) return;
  lastPeel = now;

  void loadPageSamples(ac).then(() => {
    wake();
    const live = ready();
    if (!live || !bus) return;
    if (pagePeel) {
      if (peeling) {
        try {
          fadeOut(peeling.level.gain, live.currentTime, 0.01);
          peeling.source.stop(live.currentTime + 0.03);
        } catch {}
        peeling = null;
      }
      const t = live.currentTime + 0.008;
      const v = JOURNAL_VOLUME.peel;
      const rate = rand(0.97, 1.08);
      const source = live.createBufferSource();
      source.buffer = pagePeel;
      source.playbackRate.value = rate;
      const level = live.createGain();
      level.gain.setValueAtTime(0, t);
      level.gain.linearRampToValueAtTime(v, t + 0.03);
      level.gain.setValueAtTime(
        v,
        t + Math.max(0.06, pagePeel.duration / rate - 0.08),
      );
      level.gain.linearRampToValueAtTime(0, t + pagePeel.duration / rate);
      source.connect(level).connect(bus);
      source.start(t);
      source.stop(t + pagePeel.duration / rate + 0.02);
      const voice = { source, level };
      peeling = voice;
      source.onended = () => {
        try {
          level.disconnect();
        } catch {}
        if (peeling === voice) peeling = null;
      };
      return;
    }
    // Tiny synth nudge if the peel sample is missing.
    if (!grain) return;
    const t = live.currentTime + 0.008;
    const v = JOURNAL_VOLUME.peel;
    play(
      live,
      grain,
      [
        filter(live, "highpass", 1800, 0.7),
        envelope(live, [
          [t, 0],
          [t + 0.02, v],
          [t + 0.18, 0],
        ]),
      ],
      t,
      t + 0.22,
      rand(0.9, 1.05),
    );
  });
}

/** One recorded page turn, lightly varied so repeats don’t feel identical. */
function playSampleFlip(ac: AudioContext) {
  if (!pageTurn || !bus) return;
  const t = ac.currentTime + 0.01;
  const v = JOURNAL_VOLUME.flip;
  const rate = rand(0.94, 1.06);
  const source = ac.createBufferSource();
  source.buffer = pageTurn;
  source.playbackRate.value = rate;
  const level = ac.createGain();
  level.gain.setValueAtTime(0, t);
  level.gain.linearRampToValueAtTime(v, t + 0.04);
  level.gain.setValueAtTime(v, t + Math.max(0.08, pageTurn.duration / rate - 0.12));
  level.gain.linearRampToValueAtTime(0, t + pageTurn.duration / rate);
  source.connect(level).connect(bus);
  source.start(t);
  source.stop(t + pageTurn.duration / rate + 0.02);
  source.onended = () => {
    try {
      level.disconnect();
    } catch {}
  };
}

/** Fallback if the sample never loads. */
function playSynthFlip(ac: AudioContext) {
  if (!grain || !air) return;
  const v = JOURNAL_VOLUME.flip;
  const t = ac.currentTime + 0.01;
  const sweep = 0.42 * rand(0.92, 1.08);
  const land = t + sweep * 0.78;

  play(
    ac,
    grain,
    [
      filter(ac, "highpass", 2400, 0.7),
      envelope(ac, [
        [t, 0],
        [t + 0.003, v * 0.45],
        [t + 0.022, 0],
      ]),
    ],
    t,
    t + 0.03,
  );

  const flex = filter(ac, "bandpass", 1100, 0.7);
  flex.frequency.setValueAtTime(1100, t);
  flex.frequency.exponentialRampToValueAtTime(3400, t + sweep * 0.5);
  flex.frequency.exponentialRampToValueAtTime(1500, t + sweep);
  const flexLevel = envelope(ac, [
    [t, 0],
    [t + sweep * 0.2, v * 0.35],
    [t + sweep * 0.55, v * 0.7],
  ]);
  flexLevel.gain.setTargetAtTime(0, t + sweep * 0.55, sweep * 0.14);
  play(ac, grain, [flex, flexLevel], t, t + sweep + 0.25, rand(0.82, 0.95));

  const gust = filter(ac, "lowpass", 500, 0.6);
  gust.frequency.setValueAtTime(500, t);
  gust.frequency.exponentialRampToValueAtTime(1800, t + sweep * 0.45);
  gust.frequency.exponentialRampToValueAtTime(600, t + sweep);
  const gustLevel = envelope(ac, [
    [t, 0],
    [t + sweep * 0.45, v * 0.5],
    [t + sweep, 0],
  ]);
  play(ac, air, [gust, gustLevel], t, t + sweep + 0.02);

  const slap = envelope(ac, [
    [land, 0],
    [land + 0.002, v * 0.55],
  ]);
  slap.gain.setTargetAtTime(0, land + 0.002, 0.025);
  play(ac, air, [filter(ac, "bandpass", 750, 0.9), slap], land, land + 0.2);

  const thud = envelope(ac, [
    [land, 0],
    [land + 0.004, v * 0.5],
  ]);
  thud.gain.setTargetAtTime(0, land + 0.004, 0.035);
  play(ac, air, [filter(ac, "lowpass", 220, 0.7), thud], land, land + 0.25);
}

export const journalSound = { scribble, write, flip, peel };

const UNLOCK_EVENTS = [
  "pointerdown",
  "pointerup",
  "keydown",
  "touchend",
] as const;

/**
 * Arms the journal sounds. Browsers only let audio start from a gesture, so
 * the context wakes on the first press, tap, or key - never on its own.
 */
export function useJournalSounds() {
  useEffect(() => {
    const unlock = () => {
      wake();
      // Prime the graph during the gesture so later hovers aren't silent.
      if (ctx?.state === "running" && bus) {
        try {
          const t = ctx.currentTime;
          const blank = ctx.createBuffer(1, 1, ctx.sampleRate);
          const src = ctx.createBufferSource();
          src.buffer = blank;
          const g = ctx.createGain();
          g.gain.value = 0.0001;
          src.connect(g).connect(bus);
          src.start(t);
          src.stop(t + 0.01);
        } catch {
          /* ignore prime failures */
        }
      }
    };
    for (const type of UNLOCK_EVENTS) {
      window.addEventListener(type, unlock, { capture: true, passive: true });
    }
    // Also resume when the tab becomes visible again after sleeping.
    const onVisible = () => {
      if (!document.hidden) wake();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      for (const type of UNLOCK_EVENTS) {
        window.removeEventListener(type, unlock, { capture: true });
      }
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
}

type HoverHandlers<E extends HTMLElement> = {
  onPointerEnter?: PointerEventHandler<E>;
  onFocus?: FocusEventHandler<E>;
};

/** Same gate as the CSS hover lift — phones synthesize mouse events on tap. */
function finePointerHover() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

/**
 * Handlers that scribble when an ink link is hovered or keyboard-focused,
 * calling through to any the element already had. Phone / touch stay silent.
 */
export function scribbleOnHover<E extends HTMLElement>(
  own: HoverHandlers<E> = {},
  weight = 1,
): Required<HoverHandlers<E>> {
  return {
    onPointerEnter(event) {
      if (
        finePointerHover() &&
        event.pointerType !== "touch" &&
        !event.currentTarget.matches(":disabled")
      ) {
        scribble(weight);
      }
      own.onPointerEnter?.(event);
    },
    onFocus(event) {
      if (
        finePointerHover() &&
        event.currentTarget.matches(":focus-visible")
      ) {
        scribble(weight);
      }
      own.onFocus?.(event);
    },
  };
}
