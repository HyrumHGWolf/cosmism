import Link from "next/link";
import styles from "../../church.module.css";
import bylawStyles from "./bylaws.module.css";

export default function BylawsDraftPage() {
  return (
    <>
      <p className={styles.kicker}>Locked · MVP</p>
      <h1 className={styles.title}>Bylaws</h1>
      <p className={styles.lede}>
        Locked starter bylaws. Adopt at the organizational meeting after Form
        202. Amend later as needed.
      </p>

      <article className={bylawStyles.doc}>
        <h2 className={bylawStyles.docTitle}>
          Bylaws of the Church of Cosmism
        </h2>
        <p className={bylawStyles.meta}>Texas nonprofit corporation · Locked MVP</p>

        <section>
          <h3>1. Name</h3>
          <p>The name of the corporation is Church of Cosmism (the “Church”).</p>
        </section>

        <section>
          <h3>2. Purpose</h3>
          <p>
            The Church is organized exclusively for religious purposes. It
            believes in, follows, and is subject to humanity&apos;s Common Task,
            as set forth in the Charge of the Church.
          </p>
        </section>

        <section>
          <h3>3. Members</h3>
          <p>
            The Church has members. The President admits members. In the
            future, the Board may adopt standing rules. Members belong to the
            Church; they do not elect the President or control the corporation
            unless these bylaws are later amended to say so.
          </p>
        </section>

        <section>
          <h3>4. Board of Directors</h3>
          <p>
            The Church is managed by a Board of at least three directors. The
            initial Board, and their church titles, are:
          </p>
          <ul>
            <li>President: Hyrum Hunter Graver</li>
            <li>First Counselor: Kai Miacah Mills</li>
            <li>Matriarch: Taisiya McCarthy</li>
          </ul>
          <p>
            The Board may expand by adding new directors, but only with the
            approval of the President. A vacancy in the office of President is
            filled as provided in Section 6.
          </p>
        </section>

        <section>
          <h3>5. Authority of the President</h3>
          <p>
            The President has final say over the affairs of the Church,
            including doctrine, worship, membership, and day-to-day direction.
            The First Counselor and Matriarch advise the President and serve as
            directors. The President alone elects persons to positions in the
            Church. The President may assign duties to board members or to
            members of the Church.
          </p>
        </section>

        <section>
          <h3>6. Term and succession of the President</h3>
          <p>
            The President serves until resignation or death. When the office of
            President is vacant, the remaining directors shall choose the next
            President. The new President alone elects persons to positions,
            including First Counselor, Matriarch, and any other positions.
          </p>
        </section>

        <section>
          <h3>7. Meetings</h3>
          <p>
            The Board meets as needed. Notice may be given in any reasonable
            way, including as allowed for churches under Texas law. Action may
            be taken without a meeting if all directors consent in writing or
            by electronic message.
          </p>
        </section>

        <section>
          <h3>8. Positions and duties</h3>
          <p>
            The President alone elects persons to positions. The Board may add
            new directors only with the approval of the President. The
            President may assign duties to board members or to members of the
            Church, including any duties needed for banking or administration.
          </p>
        </section>

        <section>
          <h3>9. Finances</h3>
          <p>
            The finances of the Church shall be tracked, and financial records
            shall be accessible to every board member.
          </p>
        </section>

        <section>
          <h3>10. Amendments</h3>
          <p>
            These bylaws may be amended by the Board. The President&apos;s
            approval is required for any amendment.
          </p>
        </section>
      </article>

      <aside className={styles.decision}>
        <p className={styles.decisionLabel}>Dissolution</p>
        <p>
          Omitted from these bylaws on purpose. The Form 202 dissolution clause
          is locked on the{" "}
          <Link href="/church/founding">founding desk</Link>.
        </p>
      </aside>

      <div className={styles.actions} style={{ marginTop: "2rem" }}>
        <Link href="/church/founding" className={styles.btn}>
          Founding desk
        </Link>
        <Link href="/church/charge" className={styles.btnGhost}>
          Charge
        </Link>
      </div>
    </>
  );
}
