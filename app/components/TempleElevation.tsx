import styles from "../cook.module.css";

export default function TempleElevation() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={styles.drawing}
      src="/images/east-elevation-traced.svg?v=10"
      alt="Salt Lake Temple east elevation, detailed line drawing"
    />
  );
}
