import styles from "./task.module.css";

export default function TaskPage() {
  return (
    <>
      <a className={styles.skip} href="#contents">
        Skip to the essay
      </a>

      <header className={styles.hero} id="top">
        <div className={styles.ihPage}>
          <h1 className={styles.ihTitle}>
            <span className={styles.vh}>Church of Cosmism</span>
            <span aria-hidden="true">
              <span className={`${styles.ihL} ${styles.ihThe}`}>
                <span className={styles.ihI}>the</span>
              </span>
              <span className={styles.ihL}>
                <span className={styles.ihWd}>CHURCH OF</span>
              </span>
              <span className={styles.ihL}>
                <span className={styles.ihWd}>COSMISM</span>
              </span>
            </span>
          </h1>

          <p className={`${styles.ihDef} ${styles.ihSc}`}>
            <span className={styles.vh}>
              I established this church so my family may be together forever.
            </span>
            <span aria-hidden="true">
              <span className={`${styles.ihL} ${styles.ihQuote}`}>
                &ldquo;I established this church so my family may be together
                forever.&rdquo;
              </span>
            </span>
          </p>

          <p className={`${styles.ihNames} ${styles.ihSc}`}>
            <span className={styles.ihL}>
              <span className={styles.ihAu}>
                <span className={styles.ihNm}>
                  <span className={styles.ihWd}>Hyrum</span>{" "}
                  <span className={styles.ihWd}>Wolf</span>
                </span>
              </span>
            </span>
          </p>

          <p className={styles.ihDate}>
            <time dateTime="2026-12-09">December 9, 2026</time>
          </p>
        </div>

      </header>

      <div className={`${styles.front} ${styles.mid}`} id="contents">
        <section className={styles.ack} aria-labelledby="ack-h">
          <h2 className={styles.tocKicker} id="ack-h">
            Acknowledgments
          </h2>
          <p className={styles.frontThanks}>
            Credit to Joseph Smith, to Nikolai Fedorov, to Jesus Christ, and to
            the prophets of old.
          </p>
          <p className={styles.frontLead}>
            My journey into the Common Task is only possible on the foundations
            you have prepared for me. I look forward to our meeting in the
            resurrection.
          </p>
        </section>

        <nav className={styles.toc} aria-labelledby="toc-h">
          <h2 className={styles.tocKicker} id="toc-h">
            Contents
          </h2>
          <ol className={styles.tocList}>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#formation">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>I
                </span>
                <span className={styles.tocName}>Formation of the Church</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#declaration">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>II
                </span>
                <span className={styles.tocName}>The Declaration</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#temple">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>III
                </span>
                <span className={styles.tocName}>Temple of Divine Wisdom</span>
              </a>
            </li>
          </ol>
        </nav>
      </div>

      <section className={`${styles.ch} ${styles.col}`} id="formation">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part I</span>
            <a className={styles.chTitle} href="#formation">
              Formation of the Church
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            It has been 1,993 years since Jesus Christ rose from the dead. In
            all that time, not a single church standing today is taking on the
            responsibility of fulfilling all the prophecies and the promises of
            old, the highest of which is the resurrection of the dead,
            through tangible, measurable means.
          </p>
          <p>So today I establish this church, the Church of Cosmism.</p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="declaration">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part II</span>
            <a className={styles.chTitle} href="#declaration">
              The Declaration
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            The Church of Cosmism believes in, follows, and is subject to
            humanity&apos;s Common Task. This Task is not new to the world. Put
            in words inspired by scripture, it is written on the heart of
            everyone. It appears again and again, at least in part, across
            religions and history.
          </p>
          <p>
            What follows is my formal declaration of that Task, written so it
            can be known and shared, and so others can proclaim their belief in
            it as well.
          </p>
        </div>

        <article className={styles.declarationSheet} aria-label="Formal declaration">
          <p className={styles.declarationLabel}>Formal declaration</p>
          <h3 className={styles.declarationTitle}>The Common Task</h3>
          <div className={styles.declarationBody}>
            <p>We do hereby declare this, the Common Task of Cosmism:</p>
            <p>
              We hold that humanity&apos;s highest moral and scientific duty is
              to replenish, sustain, and restore all life. Death is not our fate
              but our adversary; it can and must be overcome. All who have ever
              lived, and all who shall ever live, should be restored through the
              cooperative effort of all people. This is our Common Task.
            </p>
            <p>
              We declare that the entire human race should and must unite in
              this shared endeavor: the resurrection of our ancestors and the
              exaltation of the human family. This Task transcends every
              boundary of nation, class, and denomination. It is universal, and
              it demands the full support of each.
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
              creating conditions for universal life. Life should and shall not
              be confined to one world, but shall spread throughout the heavens,
              both for the sake of the generations to be restored, and for the
              universe itself.
            </p>
            <p>
              We declare that humanity is the nucleus, the instrument and organ
              of the universe: the means by which blind matter becomes
              conscious, moral, and loving. Without life, the cosmos would
              remain unfinished and devoid of purpose.
            </p>
            <p>
              We hold that science is the tool and religion the compass and the
              inspiration, both for the resurrection and for the exaltation of
              the human family. In them together our obligation, and the means
              of its accomplishment, are revealed. Resurrection is not only a
              hope, but a material duty laid upon us.
            </p>
            <p>
              We declare that war, conflict, and injustice are signs of
              humanity&apos;s failure to unite. The Common Task abolishes
              division, replacing competition with cooperation, and violence
              with brotherhood. Its blessings are not for the few, but for all
              generations, past, present, and yet to come.
            </p>
            <p>
              In this, life itself is the highest law we can and must answer to.
            </p>
            <p className={styles.declarationSeal}>
              To all of which we affirm and swear, in heart and mind, wealth and
              time, for this life and every life to come.
            </p>
          </div>
        </article>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="temple">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part III</span>
            <a className={styles.chTitle} href="#temple">
              Temple of Divine Wisdom
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            Orthodox philosopher Nikolai Fedorov described a new kind of sacred
            building. He imagined a museum-like temple where the living gather
            for the Common Task. He thought a place where worship and research
            serve one duty was the highest form of holiness, and that it would
            be the most ideal sacred place for the dead to be kept and one day
            restored.
          </p>
          <p>
            In Russian he named it{" "}
            <span lang="ru">Храм Премудрости Божией</span>. In English, it can
            be understood to mean the Temple of Divine Wisdom. We have
            officially begun planning its
            construction. Building will begin in 2027.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.footerTop} href="#top">
          Return to top of page
        </a>
      </footer>
    </>
  );
}
