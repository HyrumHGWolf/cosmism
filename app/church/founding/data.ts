export type Status = "open" | "draft" | "decided" | "later";

export type FoundingItem = {
  id: string;
  name: string;
  why: string;
  status: Status;
  detail: string;
  kind: "site" | "file-later";
};

/** Site docs vs file-later actions for Texas setup. */
export const foundingItems: FoundingItem[] = [
  {
    id: "name",
    name: "Legal name",
    why: "Form 202 entity name.",
    status: "decided",
    kind: "site",
    detail: "Church of Cosmism",
  },
  {
    id: "charge",
    name: "Charge (creed)",
    why: "Creed for church purpose language.",
    status: "decided",
    kind: "site",
    detail: "The Common Task on /church/charge",
  },
  {
    id: "purpose",
    name: "Purpose clause",
    why: "Short 501(c)(3) purpose for Form 202.",
    status: "decided",
    kind: "site",
    detail:
      "Religious purposes under 501(c)(3); believes in, follows, and is subject to humanity's Common Task; no private profit; no political campaigns.",
  },
  {
    id: "dissolution",
    name: "Dissolution clause",
    why: "Required on Form 202 for tax-exempt organizing docs.",
    status: "decided",
    kind: "site",
    detail: "Full clause on founding desk (assets to 501(c)(3) / Common Task or government).",
  },
  {
    id: "membership",
    name: "Membership model",
    why: "Form 202: has members; board manages.",
    status: "decided",
    kind: "site",
    detail:
      "Has members; joining rules later; board manages; members do not elect the President.",
  },
  {
    id: "board",
    name: "Board and titles",
    why: "Three directors on Form 202.",
    status: "decided",
    kind: "site",
    detail:
      "Hyrum Hunter Graver, President; Kai Miacah Mills, First Counselor; Taisiya McCarthy, Matriarch. President final say; until resignation or death; board chooses successor.",
  },
  {
    id: "addresses",
    name: "Agent and director addresses",
    why: "Form 202 registered office and director addresses.",
    status: "decided",
    kind: "site",
    detail:
      "Agent + Hyrum/Taisiya: 25803 Torch Lily, San Antonio, TX 78260. Kai: 25334 Bormann Dr, New Braunfels, TX 78132. Rentals: verify before filing.",
  },
  {
    id: "bylaws",
    name: "Bylaws",
    why: "Adopt after formation; keep text on this site.",
    status: "decided",
    kind: "site",
    detail:
      "Locked MVP on /church/founding/bylaws. Adopt at organizational meeting after Form 202. Includes finance tracking accessible to every board member.",
  },
  {
    id: "matriarch-spelling",
    name: "Matriarch legal name spelling",
    why: "Must match ID on Form 202.",
    status: "decided",
    kind: "site",
    detail: "Taisiya McCarthy (confirmed).",
  },
  {
    id: "sos-name-check",
    name: "Check name availability (Texas SOS)",
    why: "Confirm Church of Cosmism is free before filing.",
    status: "later",
    kind: "file-later",
    detail: "Search SOSDirect / Texas Secretary of State before Form 202.",
  },
  {
    id: "form202",
    name: "File Texas Form 202",
    why: "Creates the nonprofit corporation.",
    status: "later",
    kind: "file-later",
    detail: "Use locked purpose, dissolution, board, agent, members=yes.",
  },
  {
    id: "org-meeting",
    name: "Organizational meeting + minutes",
    why: "Adopt bylaws, confirm officers, bank resolution.",
    status: "later",
    kind: "file-later",
    detail: "After Form 202 is accepted.",
  },
  {
    id: "ein",
    name: "Get EIN (IRS SS-4)",
    why: "Needed for bank account.",
    status: "later",
    kind: "file-later",
    detail: "Free online after the corporation exists.",
  },
  {
    id: "bank",
    name: "Open church bank account",
    why: "Receive gifts under church name.",
    status: "later",
    kind: "file-later",
    detail: "Bring stamped Form 202, EIN, bylaws, IDs.",
  },
  {
    id: "ap209",
    name: "Texas AP-209 tax exemption",
    why: "Sales / franchise tax exemption for religious orgs.",
    status: "later",
    kind: "file-later",
    detail: "After regular worship is underway.",
  },
  {
    id: "form1023",
    name: "IRS Form 1023 (optional)",
    why: "Determination letter for donors/banks.",
    status: "later",
    kind: "file-later",
    detail: "Optional for churches; decide later.",
  },
  {
    id: "property",
    name: "Property tax exemption",
    why: "Form 50-117 when church owns property.",
    status: "later",
    kind: "file-later",
    detail: "Only after owning land/building.",
  },
];
