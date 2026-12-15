import Link from "next/link";
import styles from "../church.module.css";
import chargeStyles from "./charge.module.css";

export default function ChargePage() {
  return (
    <>
      <p className={styles.kicker}>Creed · Legal setup</p>
      <h1 className={styles.title}>The Common Task</h1>

      <div className={styles.prose}>
        <p>
          The Church of Cosmism believes in, follows, and is subject to
          humanity&apos;s Common Task. This Charge is the creed used for church
          formation and purpose language.
        </p>
      </div>

      <article className={chargeStyles.declaration} aria-labelledby="declaration-title">
        <p className={chargeStyles.declarationKicker}>Formal declaration</p>
        <h2 id="declaration-title" className={chargeStyles.declarationTitle}>
          The Common Task
        </h2>

        <div className={chargeStyles.body}>
          <p>We do hereby declare this, the Common Task of Cosmism:</p>

          <p>
            We hold that humanity&apos;s highest moral and scientific duty is to
            replenish, sustain, and restore all life. Death is not our fate but
            our adversary; it can and must be overcome. All who have ever lived,
            and all who shall ever live, should be restored through the
            cooperative effort of all people. This is our Common Task.
          </p>

          <p>
            We declare that the entire human race should and must unite in this
            shared endeavor: the resurrection of our ancestors and the
            exaltation of the human family. This Task transcends every boundary
            of nation, class, and denomination. It is universal, and it demands the
            full support of each.
          </p>

          <p>
            We affirm that humanity must cultivate itself in eternal progress.
            To be worthy of the Common Task we must acquire selflessness,
            brotherhood, and harmony. The resurrection effort is at once
            technical and moral; egoism, violence, and exploitation must yield
            to responsibility, cooperation, and solidarity.
          </p>

          <p>
            We proclaim that mankind must rise above its mortal state. We are
            called to cultivate nature and weather, and in time the cosmos,
            creating conditions for universal life. Life should and shall not be
            confined to one world, but shall spread throughout the heavens, both
            for the sake of the generations to be restored, and for the universe
            itself.
          </p>

          <p>
            We declare that humanity is the nucleus, the instrument and organ of
            the universe: the means by which blind matter becomes conscious,
            moral, and loving. Without life, the cosmos would remain unfinished
            and devoid of purpose.
          </p>

          <p>
            We hold that science is the tool and religion the compass and the
            inspiration, both for the resurrection and for the exaltation of the
            human family. In them together our obligation, and the means of its
            accomplishment, are revealed. Resurrection is not only a hope, but a
            material duty laid upon us.
          </p>

          <p>
            We declare that war, conflict, and injustice are signs of
            humanity&apos;s failure to unite. The Common Task abolishes division,
            replacing competition with cooperation, and violence with
            brotherhood. Its blessings are not for the few, but for all
            generations, past, present, and yet to come.
          </p>

          <p>
            In this, life itself is the highest law we can and must answer to.
          </p>

          <p className={chargeStyles.seal}>
            To all of which we affirm and swear, in heart and mind, wealth and
            time, for this life and every life to come.
          </p>
        </div>
      </article>

      <aside className={styles.decision}>
        <p className={styles.decisionLabel}>Purpose clause (short)</p>
        <p>
          The Church is organized exclusively for religious purposes under
          section 501(c)(3). It believes in, follows, and is subject to
          humanity&apos;s Common Task, as set forth in the Charge of the Church.
          No private profit; no political campaigns.
        </p>
      </aside>

      <div className={styles.actions} style={{ marginTop: "2rem" }}>
        <Link href="/church/founding" className={styles.btn}>
          Founding desk
        </Link>
        <Link href="/" className={styles.btnGhost}>
          Home
        </Link>
      </div>
    </>
  );
}
