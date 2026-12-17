/** Essay parts + relative lengths (from body character counts). */
export type EssaySection = {
  id: string;
  part: string;
  title: string;
  /** Relative body length; drives side-guide segment height. */
  weight: number;
};

export const ESSAY_SECTIONS: readonly EssaySection[] = [
  { id: "preface", part: "I", title: "For My Family", weight: 14 },
  { id: "formation", part: "II", title: "Why a Church?", weight: 22 },
  { id: "declaration", part: "III", title: "The Common Task", weight: 35 },
  { id: "temple", part: "IV", title: "Temple of Divine Wisdom", weight: 38 },
  { id: "reality", part: "V", title: "What It Will Take", weight: 46 },
  { id: "conclusion", part: "VI", title: "What Love Asks of Us", weight: 13 },
] as const;
