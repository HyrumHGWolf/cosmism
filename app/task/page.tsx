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
              I will establish this church so my family may be together forever.
            </span>
            <span aria-hidden="true">
              <span className={`${styles.ihL} ${styles.ihQuote}`}>
                &ldquo;I will establish this church so my family may be together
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
            Credit to Joseph Smith, to Nikolai Fedorov, to Jesus Christ, to the
            prophets of old, and to my Heavenly Father.
          </p>
          <p className={styles.frontLead}>
            My journey into the Common Task is only possible on the foundations
            you have prepared for me. I look forward to our meeting when the
            kingdom of heaven has been built on earth.
          </p>
        </section>

        <nav className={styles.toc} aria-labelledby="toc-h">
          <h2 className={styles.tocKicker} id="toc-h">
            Contents
          </h2>
          <ol className={styles.tocList}>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#preface">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>I
                </span>
                <span className={styles.tocName}>Preface</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#formation">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>II
                </span>
                <span className={styles.tocName}>Formation of the Church</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#declaration">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>III
                </span>
                <span className={styles.tocName}>The Declaration</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#temple">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>IV
                </span>
                <span className={styles.tocName}>Temple of Divine Wisdom</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#reality">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>V
                </span>
                <span className={styles.tocName}>Reality</span>
              </a>
            </li>
            <li className={styles.tocItem}>
              <a className={styles.tocLink} href="#conclusion">
                <span className={styles.tocNum}>
                  <span className={styles.vh}>Part </span>VI
                </span>
                <span className={styles.tocName}>Conclusion</span>
              </a>
            </li>
          </ol>
        </nav>
      </div>

      <section className={`${styles.ch} ${styles.col}`} id="preface">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part I</span>
            <a className={styles.chTitle} href="#preface">
              Preface
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            For several years I have grappled with what to do to push forward
            the Common Task. This Task, which I am about to lay before
            you, is nothing short of impossible, even more so with my current
            circumstances and resources, and while the progress I have made will
            likely one day yield positive results, I fear real results and
            progress toward the things I consider most important will be delayed
            by years if not decades if I do it by myself.
          </p>
          <p>
            So in this application, I am going to pitch to you what I plan to do
            in the future, and if you see this as a thing worth doing, I&apos;d
            ask you to back me so my work can begin immediately instead of in a
            decade. I understand for most people the fellowship pays them to
            drop out of school to work on what&apos;s important. I did that
            already. Now I need help not waiting to work on what matters most.
          </p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="formation">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part II</span>
            <a className={styles.chTitle} href="#formation">
              Formation of the Church
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            At the time of this application, it has been 1,993 years since Jesus
            Christ rose from the dead. In all that time, not a single church
            standing today is taking on the responsibility of fulfilling all the
            prophecies and the promises of old, the highest of which is the
            resurrection of the dead, through tangible, measurable means.
          </p>
          <p>
            I plan to establish a church that breaks that pattern, the Church of
            Cosmism.
          </p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="declaration">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part III</span>
            <a className={styles.chTitle} href="#declaration">
              The Declaration
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            The Church of Cosmism will believe in, follow, and be subject to
            humanity&apos;s Common Task. This Task is not new to the world. Put
            in words inspired by scripture, it is written on the heart of
            everyone. It appears again and again, at least in part, across
            religions and history.
          </p>
          <p>
            What follows is my current version of the formal declaration of that
            Task, written so it can be known and shared, and so others can
            proclaim their belief in it as well.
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

        <div className={styles.prose}>
          <p>
            I still need to spend a lot more time studying cosmism. The
            declaration of the Common Task has come a long way from what I had
            even a year ago, but it still has a long way to go.
          </p>
          <p>
            Studying cosmism will almost certainly mean learning Russian, and
            going deeper into Russian Orthodox Christianity. The strongest
            thinking on this Task comes from Nikolai Fedorov, and he never
            published a finished work. What we have is from his personal
            writings, kept in Russian, with only one English rendering that is
            merely serviceable.
          </p>
          <p>
            Those original pages in Russian are thick with Orthodox language and
            symbol, and much of that meaning has not yet been carried cleanly
            into English, or into how his ideas are usually retold.
          </p>
          <p>
            I do bring a solid Mormon background into this, though, and I
            believe it overlaps with his thought in ways that will help shape
            some needed adaptations. On my two-year mission I spent a great deal
            of time with teachers, thinkers, and philosophers of my faith, and
            came to understand it more fully. That understanding is part of what
            I am carrying into this work.
          </p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="temple">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part IV</span>
            <a className={styles.chTitle} href="#temple">
              Temple of Divine Wisdom
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            Orthodox philosopher Nikolai Fedorov wrote of a temple that was also
            a museum and a school, a gathering of the living for the work of
            remembering, studying, and restoring the dead. In his thought it
            held together worship and knowledge, art and science, the memory of
            the fathers and the work of their sons.
          </p>
          <p>
            It took up the dead, and the forces in nature that cause death, so
            those forces might be turned toward life. Hard to put cleanly. In
            his original writings, it feels less like plans for a building and
            more like a plan for how the world itself should be.
          </p>
          <p>
            In Russian he named it{" "}
            <span lang="ru" className={styles.ru}>
              Храм Премудрости Божией
            </span>. In English, it can
            be understood to mean Temple of Divine Wisdom.
          </p>
          <p>
            This is, I believe, the most important starting place for the
            church. People around the world are coming back to these ideas on
            their own. Technology and global markets are shifting everything,
            and people, including myself, crave solid ground and purpose. This
            is it.
          </p>
          <p>
            While the temple will serve several purposes, there are three in
            particular I want to focus on to start with. Here is how I am
            working on each of them now.
          </p>
          <p>
            It needs to be a religious gathering center, a place where people
            can learn the Task and stand with one another in it. Right now I am
            working with the Mormon Transhumanist Association as I keep learning
            how to gather religious people around this work.
          </p>
          <p>
            It needs to be a research facility, where the science required for
            the Common Task can be developed. Right now I am working with
            research nonprofits in biotech as I keep learning how to build that.
          </p>
          <p>
            And lastly, and most important today, because my parents are growing
            older and people I love are dying: it needs to be a place to store
            the dead, a place with the stability, faith, and conviction that
            only a church or a temple can provide. Right now I am working full
            time at Cryopets. They are on the frontier of the best ways to care
            for the dead in a way that tangibly keeps resurrection, sooner
            rather than later, on the table.
          </p>
          <p>
            I hope with the support of the fellowship to have the first Temple
            of Divine Wisdom in operation by the 2,000 year anniversary of the
            resurrection of Jesus Christ. But I know that with your support we
            can at least have it planned, funded, and under construction by
            then.
          </p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="reality">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part V</span>
            <a className={styles.chTitle} href="#reality">
              Reality
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            There are a lot of really valid objections you are probably having,
            and I want to call them out. First of all, I do not have enough
            momentum to make it easy for you to back this. You would be backing
            me as a founder, and the Common Task itself, rather than a large
            amount of progress that has already been built.
          </p>
          <p>
            I understand that I am at the top of the age range, and one of my
            greatest regrets is not having found this and started working on it
            when I was a younger teenager. There is simply not enough time in
            the world, and I wish I had started sooner. I understand that
            backing a 22-year-old with little progress may be difficult when
            there are younger people with more progress already behind them.
          </p>
          <p>
            To be completely honest, I only found out recently that the
            application deadline for this year would be December 20th. While this
            is years of thinking and work, as it may seem clear, this
            application was a bit thrown together. There is probably a lot more
            polishing I would have done on it if I had known the deadline was
            going to be sooner than it was in prior years.
          </p>
          <p>
            I honestly do not know if I would be a good fit for the fellowship.
          </p>
        </div>
      </section>

      <section className={`${styles.ch} ${styles.col}`} id="conclusion">
        <header className={styles.chHead}>
          <h2 className={styles.chH}>
            <span className={styles.chKicker}>Part VI</span>
            <a className={styles.chTitle} href="#conclusion">
              Conclusion
            </a>
          </h2>
        </header>
        <div className={styles.prose}>
          <p>
            I have laid out what I plan to do: establish the Church of Cosmism,
            declare the Common Task, and begin the Temple of Divine Wisdom. I
            have also said plainly what stands in the way.
          </p>
          <p>
            I know this sounds impossible and implausible, but I am certain this
            is my life&apos;s work. And that certainty comes from my love for my
            family and my friends.
          </p>
          <p>
            Jesus Christ rose from the dead. And I will spend my whole life
            ensuring that my family, and even you, will rise from the dead as
            well. We are up against impossible circumstances, so may God save us
            all, or at least help us save each other.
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
