import Link from "next/link";
import styles from "./church.module.css";

const setupPages = [
  {
    href: "/church/founding",
    label: "Founding desk",
    note: "Form 202 checklist, board, addresses, dissolution",
  },
  {
    href: "/church/founding/bylaws",
    label: "Bylaws",
    note: "MVP bylaws draft for board adoption",
  },
  {
    href: "/church/charge",
    label: "Charge",
    note: "Creed for church status and purpose language",
  },
];

export default function ChurchHomePage() {
  return (
    <>
      <p className={styles.kicker}>Internal setup · Not a public church site</p>
      <h1 className={styles.title}>Church of Cosmism</h1>
      <p className={styles.lede}>
        Working pages for Texas legal formation only. A public site for visitors
        can come later.
      </p>

      <div className={styles.actions}>
        <Link href="/church/founding" className={styles.btn}>
          Founding desk
        </Link>
        <Link href="/church/founding/bylaws" className={styles.btnGhost}>
          Bylaws
        </Link>
        <Link href="/church/charge" className={styles.btnGhost}>
          Charge
        </Link>
      </div>

      <section className={styles.section} aria-labelledby="setup-pages">
        <h2 id="setup-pages" className={styles.sectionTitle}>
          Setup pages
        </h2>
        <ul className={styles.list}>
          {setupPages.map((page) => (
            <li key={page.href}>
              <strong>
                <Link href={page.href}>{page.label}</Link>
              </strong>
              <span> — {page.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
