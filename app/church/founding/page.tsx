import Link from "next/link";
import styles from "../church.module.css";
import { foundingItems } from "./data";

function pillClass(status: string) {
  if (status === "open" || status === "draft") {
    return `${styles.pill} ${styles.pillOpen}`;
  }
  if (status === "decided") return `${styles.pill} ${styles.pillPublic}`;
  return `${styles.pill} ${styles.pillInternal}`;
}

export default function FoundingPage() {
  const onSite = foundingItems.filter((item) => item.kind === "site");
  const fileLater = foundingItems.filter((item) => item.kind === "file-later");

  return (
    <>
      <p className={styles.kicker}>Texas · Legal setup</p>
      <h1 className={styles.title}>Founding desk</h1>
      <p className={styles.lede}>
        Decisions and wording live on this site. Actual government filings stay
        on the &quot;file later&quot; list until you are ready.
      </p>

      <div className={styles.actions}>
        <Link href="/" className={styles.btnGhost}>
          Home
        </Link>
        <Link href="/church/charge" className={styles.btnGhost}>
          Charge
        </Link>
        <Link href="/church/founding/bylaws" className={styles.btn}>
          Bylaws
        </Link>
      </div>

      <section>
        <h2 className={styles.sectionTitle}>On this website</h2>
        <p className={styles.sectionBody}>
          Wording and decisions we keep here. Walk these one by one in chat.
        </p>
        <div className={styles.statusGrid}>
          {onSite.map((item) => (
            <article key={item.id} className={styles.statusCard} id={item.id}>
              <div className={styles.statusRow}>
                <h3 className={styles.statusName}>{item.name}</h3>
                <span className={pillClass(item.status)}>{item.status}</span>
              </div>
              <p className={styles.statusMeta}>{item.why}</p>
              <p className={styles.statusMeta}>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>File later</h2>
        <p className={styles.sectionBody}>
          Real-world actions with Texas SOS, IRS, bank, or Comptroller. Do these
          when the site packet is complete.
        </p>
        <div className={styles.statusGrid}>
          {fileLater.map((item) => (
            <article key={item.id} className={styles.statusCard} id={item.id}>
              <div className={styles.statusRow}>
                <h3 className={styles.statusName}>{item.name}</h3>
                <span className={pillClass(item.status)}>later</span>
              </div>
              <p className={styles.statusMeta}>{item.why}</p>
              <p className={styles.statusMeta}>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.walk}>
        <h2 className={styles.walkTitle}>Website packet</h2>
        <p className={styles.walkBody}>
          <strong>Bylaws:</strong> locked. <strong>Matriarch name:</strong>{" "}
          Taisiya McCarthy (confirmed). Site decisions for formation are
          complete. Remaining items are on the File later list.
        </p>
      </section>

      <aside className={styles.decision}>
        <p className={styles.decisionLabel}>Dissolution clause · Locked</p>
        <p>
          Upon the dissolution of the corporation, assets shall be distributed
          for one or more exempt purposes within the meaning of section
          501(c)(3) of the Internal Revenue Code (or the corresponding section
          of any future federal tax code), preferably to one or more
          organizations organized and operated exclusively for religious
          purposes that believe in, follow, and are subject to humanity&apos;s
          Common Task; or to the federal government, or to a state or local
          government, for a public purpose. Any such assets not so disposed of
          shall be disposed of by a court of competent jurisdiction of the
          county in which the principal office of the corporation is then
          located, exclusively for such purposes.
        </p>
      </aside>
    </>
  );
}
