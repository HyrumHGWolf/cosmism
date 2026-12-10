import styles from "./cosmism-mark.module.css";

type CosmismMarkProps = {
  className?: string;
  title?: string;
};

/** Geometric resurrection mark: orbit rings + ascending spark. */
export function CosmismMark({
  className,
  title = "Church of Cosmism mark",
}: CosmismMarkProps) {
  return (
    <svg
      className={[styles.mark, className].filter(Boolean).join(" ")}
      viewBox="0 0 96 96"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <circle className={styles.ringOuter} cx="48" cy="48" r="34" />
      <g className={styles.orbitA}>
        <ellipse cx="48" cy="48" rx="34" ry="14" />
      </g>
      <g className={styles.orbitB}>
        <ellipse cx="48" cy="48" rx="34" ry="14" />
      </g>
      <circle className={styles.core} cx="48" cy="48" r="7" />
      <path
        className={styles.spark}
        d="M48 18 L51.2 38.5 L48 34.8 L44.8 38.5 Z"
      />
      <circle className={styles.node} cx="48" cy="14" r="3.2" />
      <circle className={styles.nodeSoft} cx="78" cy="52" r="2.2" />
      <circle className={styles.nodeSoft} cx="22" cy="40" r="2" />
    </svg>
  );
}
