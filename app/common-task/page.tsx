import Link from "next/link";
import styles from "./public.module.css";

export default function CommonTaskPublicPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.brand}>Church of Cosmism</p>
        <nav className={styles.headerNav} aria-label="Sites">
          <Link href="/temple">Temple of Divine Wisdom</Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={styles.heroContent}>
          <h1 className={styles.heroBrand}>Church of Cosmism</h1>
          <p className={styles.heroLine}>
            Death is not our fate. It is our adversary.
          </p>
          <p className={styles.heroSupport}>
            The church of the Common Task: restore the dead, exalt the living,
            and unite religion with science to fulfill the material duty of
            resurrection.
          </p>
          <div className={styles.ctaRow}>
            <a className={styles.cta} href="#task">
              Read the Task
            </a>
            <a className={styles.ctaGhost} href="#building">
              What we are building
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} id="building">
        <div className={styles.sectionInner}>
          <p className={styles.kicker}>The project</p>
          <h2 className={styles.sectionTitle}>What we are building</h2>
          <div className={styles.prose}>
            <p>
              <strong>Church of Cosmism</strong> is a living religious body
              whose creed is humanity&apos;s Common Task. It treats resurrection
              as the work: moral formation combined with scientific labor, and
              care for those who have died.
            </p>
          </div>

          <div className={styles.workGrid}>
            <article className={styles.workItem}>
              <p className={styles.workIndex} aria-hidden="true">
                I
              </p>
              <div>
                <h3>Religion</h3>
                <p>
                  The church believes in, follows, and is subject to the Common
                  Task, voicing its creed and organizing its worship,
                  membership, and presidency.
                </p>
              </div>
            </article>
            <article className={styles.workItem}>
              <p className={styles.workIndex} aria-hidden="true">
                II
              </p>
              <div>
                <h3>Science</h3>
                <p>
                  We understand that faith without works is dead. The church was
                  organized to do the work of research and technical duty that
                  other religious institutions have not, namely the revival of
                  the dead and the building up of the conditions of everlasting
                  life.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionTask}`} id="task">
        <div className={styles.sectionInner}>
          <p className={styles.kicker}>Creed</p>
          <h2 className={styles.sectionTitle}>The Common Task</h2>
          <div className={styles.prose}>
            <p>
              The Church of Cosmism believes in, follows, and is subject to
              humanity&apos;s Common Task. This is the Task.
            </p>
          </div>

          <article className={styles.declaration}>
            <div className={styles.declarationFrame}>
              <h3 className={styles.declarationTitle}>Formal declaration</h3>
              <div className={styles.declarationBody}>
                <p>We do hereby declare this, the Common Task of Cosmism:</p>
                <p>
                  We hold that humanity&apos;s highest moral and scientific duty
                  is to replenish, sustain, and restore all life. Death is not
                  our fate but our adversary; it can and must be overcome. All
                  who have ever lived, and all who shall ever live, should be
                  restored through the cooperative effort of all people. This is
                  our Common Task.
                </p>
                <p>
                  We declare that the entire human race should and must unite in
                  this shared endeavor: the resurrection of our ancestors and
                  the exaltation of the human family. This Task transcends every
                  boundary of nation, class, and denomination. It is universal,
                  and it demands the full support of each.
                </p>
                <p>
                  We affirm that humanity must cultivate itself in eternal
                  progress. To be worthy of the Common Task we must acquire
                  selflessness, brotherhood, and harmony. The resurrection
                  effort is at once technical and moral; egoism, violence, and
                  exploitation must yield to responsibility, cooperation, and
                  solidarity.
                </p>
                <p>
                  We proclaim that mankind must rise above its mortal state. We
                  are called to cultivate nature and weather, and in time the
                  cosmos, creating conditions for universal life. Life should
                  and shall not be confined to one world, but shall spread
                  throughout the heavens, both for the sake of the generations
                  to be restored, and for the universe itself.
                </p>
                <p>
                  We declare that humanity is the nucleus, the instrument and
                  organ of the universe: the means by which blind matter becomes
                  conscious, moral, and loving. Without life, the cosmos would
                  remain unfinished and devoid of purpose.
                </p>
                <p>
                  We hold that science is the tool and religion the compass and
                  the inspiration, both for the resurrection and for the
                  exaltation of the human family. In them together our
                  obligation, and the means of its accomplishment, are revealed.
                  Resurrection is not only a hope, but a material duty laid upon
                  us.
                </p>
                <p>
                  We declare that war, conflict, and injustice are signs of
                  humanity&apos;s failure to unite. The Common Task abolishes
                  division, replacing competition with cooperation, and violence
                  with brotherhood. Its blessings are not for the few, but for
                  all generations, past, present, and yet to come.
                </p>
                <p>
                  In this, life itself is the highest law we can and must answer
                  to.
                </p>
                <p className={styles.seal}>
                  To all of which we affirm and swear, in heart and mind, wealth
                  and time, for this life and every life to come.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionStatus}`}>
        <div className={styles.sectionInner}>
          <p className={styles.kicker}>Status</p>
          <h2 className={styles.sectionTitle}>Where this stands</h2>
          <div className={styles.prose}>
            <p>
              With the Task written and the church&apos;s organization
              beginning, the physical nature of the Task begins: gathering of
              people and resources, the start of the research, and the long,
              careful care of our waiting dead.
            </p>
            <p>
              See the{" "}
              <Link href="/temple">Temple of Divine Wisdom</Link>.
            </p>
            <p className={styles.presidency}>
              Founded under the presidency of{" "}
              <strong>Hyrum Hunter Graver</strong>.
            </p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerRule} aria-hidden="true" />
        <p>
          <strong>Church of Cosmism</strong>
        </p>
        <p>
          <Link href="/temple">Temple of Divine Wisdom</Link>
        </p>
      </footer>
    </div>
  );
}
