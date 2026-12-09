import styles from "../cook.module.css";

const PARTS = [
  {
    id: "principal-elevation",
    src: "/images/sheet-parts/traced/principal-elevation.svg",
    className: styles.partElevation,
    alt: "Principal temple elevation",
  },
  {
    id: "east-elevation-archive",
    src: "/images/sheet-parts/traced/east-elevation-archive.svg",
    className: styles.partEast,
    alt: "East elevation archive drawing",
  },
  {
    id: "longitudinal-section",
    src: "/images/sheet-parts/traced/longitudinal-section.svg",
    className: styles.partSection,
    alt: "Longitudinal section cutaway",
  },
  {
    id: "tower-detail",
    src: "/images/sheet-parts/traced/tower-detail.svg",
    className: styles.partTower,
    alt: "Tower detail with Moroni",
  },
  {
    id: "inscription-stone",
    src: "/images/sheet-parts/traced/inscription-stone.svg",
    className: styles.partInscription,
    alt: "Holiness to the Lord inscription stone",
  },
  {
    id: "proportion-diagrams",
    src: "/images/sheet-parts/traced/proportion-diagrams.svg",
    className: styles.partProportion,
    alt: "Proportion diagrams",
  },
  {
    id: "baptismal-font",
    src: "/images/sheet-parts/traced/baptismal-font.svg",
    className: styles.partFont,
    alt: "Baptismal font on twelve oxen",
  },
  {
    id: "window-study",
    src: "/images/sheet-parts/traced/window-study.svg",
    className: styles.partWindow,
    alt: "Gothic window study",
  },
  {
    id: "doorknob-beehive",
    src: "/images/sheet-parts/traced/doorknob-beehive.svg",
    className: styles.partKnob,
    alt: "Beehive doorknob medallion",
  },
  {
    id: "masonry-detail",
    src: "/images/sheet-parts/traced/masonry-detail.svg",
    className: styles.partMasonry,
    alt: "Masonry detail",
  },
  {
    id: "floor-plan",
    src: "/images/sheet-parts/traced/floor-plan.svg",
    className: styles.partPlan,
    alt: "Floor plan",
  },
  {
    id: "ornament",
    src: "/images/sheet-parts/traced/ornament.svg",
    className: styles.partOrnament,
    alt: "Decorative ornament",
  },
  {
    id: "south-elevation-archive",
    src: "/images/sheet-parts/traced/south-elevation-archive.svg",
    className: styles.partSouth,
    alt: "South elevation archive drawing",
  },
  {
    id: "basement-plan-archive",
    src: "/images/sheet-parts/traced/basement-plan-archive.svg",
    className: styles.partBasement,
    alt: "Basement plan archive drawing",
  },
  {
    id: "footings-plan-archive",
    src: "/images/sheet-parts/traced/footings-plan-archive.svg",
    className: styles.partFootings,
    alt: "Footings plan archive drawing",
  },
  {
    id: "piercy-engraving",
    src: "/images/sheet-parts/traced/piercy-engraving.svg",
    className: styles.partPiercy,
    alt: "Piercy temple engraving",
  },
] as const;

export default function SheetParts() {
  return (
    <div className={styles.sheet} aria-label="Traced temple sheet parts">
      {PARTS.map((part) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={part.id}
          className={`${styles.part} ${part.className}`}
          src={`${part.src}?v=2`}
          alt={part.alt}
          draggable={false}
        />
      ))}
    </div>
  );
}
