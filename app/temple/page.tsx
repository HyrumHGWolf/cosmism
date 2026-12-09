import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.stage}>
      <Image
        src="/images/temple-sheet.jpg"
        alt="Salt Lake Temple architectural drawing sheet on aged paper"
        fill
        priority
        sizes="100vw"
        unoptimized
        className={styles.image}
      />
    </main>
  );
}
