import fs from "fs";
import path from "path";
import styles from "./parts.module.css";

type Part = {
  id: string;
  label: string;
  width: number;
  height: number;
  paths: number;
  svg: string;
  preview: string;
  source: string;
};

export default function PartsPage() {
  const manifestPath = path.join(
    process.cwd(),
    "public",
    "images",
    "sheet-parts",
    "manifest.json"
  );
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
    parts: Part[];
  };

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Temple sheet parts</h1>
        <p>
          {manifest.parts.length} traced objects from the collage poster plus
          Truman O. Angell / Piercy archive sources.
        </p>
      </header>
      <div className={styles.grid}>
        {manifest.parts.map((part) => (
          <figure key={part.id} className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${part.preview}?v=2`} alt={part.label} />
            <figcaption>
              <strong>{part.id}</strong>
              <span>{part.label}</span>
              <span className={styles.meta}>
                {part.width}×{part.height} · {part.paths} paths · {part.source}
              </span>
              <a href={part.svg} target="_blank" rel="noreferrer">
                open SVG
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
