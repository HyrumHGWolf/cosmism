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
            I mean to found a church to raise a righteous religious order: one that
            will care for the dead, build the means to resurrect them, and shape
            the world toward everlasting life with my family. I love my family. I
            want us to be together forever.
          </p>
          <p>
            That means taking over care of my father&apos;s body when the time
            comes, preparing a line of care so my sons can one day take over for
            me, and working until we are reunited. That is the Common Task as I
            mean to take it up, and everything that follows comes from that.
          </p>
          <p>
            For my formative years my life guided me toward this, and recently I
            have arranged my life around it. I spent two years as a missionary
            preaching resurrection and eternal families. I work full time at a
            cryosleep company trying to make that hope material. I help longevity
            and biostasis nonprofits for the same reason.
          </p>
          <p>
            People at church think I am nuts for what I do. People at work think
            I am nuts for what I believe. I am prepared to sacrifice everything
            for this. Nothing will stop it. It is my life&apos;s mission. This is
            for my father. This is for my sons. This is it.
          </p>
          <p>
            I try to see this as a gift, but it often feels more like a burden. I
            am working on it because it does not seem like anybody else is going
            to, or will. If I wait for someone better positioned to take it up, it
            most likely will not save my father, and is unlikely to save me.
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
            It has been 1,993 years since Jesus Christ rose from the dead. In all
            that time, not a single church standing today is taking on the
            responsibility of fulfilling all the prophecies and the promises of
            old, the highest of which is the resurrection of the dead, through
            tangible, measurable means.
          </p>
          <p>
            I plan to establish a church that breaks that pattern, the Church of
            Cosmism. It does not seek to replace the faith people already have.
            I will keep my own beliefs and practices outside of it, and I expect
            others will too.
          </p>
          <p>
            What it offers is an increase in faith: a way to bring out a more
            perfect brightness of hope that all persons and people can carry into
            material reality. Resurrection, reunion, everlasting life with the
            people we love, a labor we take up together.
          </p>
          <p>
            This will not be a company. It does not make sense as a for-profit,
            and a normal nonprofit is not enough either. The core engine has to
            be religiously fanatic, and you do not get that from a nonprofit.
            You get it from a church. Early Mormon consecration is the pattern I
            mean to follow: time, talents, money, and possessions, voluntarily
            offered to something people actually believe in. Broke saints built a
            people, a state, a global church, and one of the largest humanitarian
            forces in the world. Mission-aligned people come first, and
            everything else follows.
          </p>
          <p>
            Today the world treats death as necessary and impossible to overcome.
            Religion has gotten too comfortable, too focused on cushy seats and
            talk, and not enough on work. Science and longevity often refuse
            faith on principle, even though the work that matters requires
            believing something the zeitgeist calls impossible.
          </p>
          <p>
            A lot of what gets called progress on death is incomplete or fake: a
            powerful narrative used to peddle supplements, while none of it will
            save my father, or yours. Sons keep losing fathers to a problem
            everyone treats as settled. I am pushing against that stagnation so
            the line of care can start with me.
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
            in words inspired by scripture, I found it to be written on the heart
            of everyone. It appears again and again, at least in part, across
            religions and history.
          </p>
          <p>
            I am taking this Task up first for my father, and for the sons who
            will one day stand where I stand. I love my family, and I refuse to
            let death keep them.
          </p>
          <p>
            What follows is my current version of the formal declaration. It does
            not need to be a finished theology. History shows these things keep
            developing. What matters first is a clear enough goal that people can
            walk toward it. We can fine-tune the rest later.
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
            <p>
              To all of which we affirm and swear, in heart and mind, wealth and
              time, for this life and every life to come.
            </p>
          </div>
        </article>

        <div className={styles.prose}>
          <p>
            I still have more study ahead, including Russian and the Orthodox
            depth in Fedorov&apos;s own pages. I also bring a Mormon formation
            into this: two years on a mission with teachers and thinkers of my
            faith, and a conviction that we are meant to become like God, and
            that the frontier of building the kingdom still matters.
          </p>
          <p>
            Fedorov assumed the Task would happen whether he built it or not. I
            think that was his greatest mistake. I will not make it.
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
            Orthodox philosopher Nikolai Fedorov described a special place that
            needed to be built. It was at once a temple, but also a museum, and a
            school, where the living would gather to remember, study, and restore
            the dead. Worship and knowledge belonged together there, as did art
            and science, and the memory of the fathers with the work of their
            sons. The temple was meant to take up the dead, and even the forces
            in nature that cause death, so those forces could be turned toward
            life. He did not write this simply. His pages can feel tangled even
            when the duty underneath is clear.
          </p>
          <p>
            In Russian he named it{" "}
            <span lang="ru" className={styles.ru}>
              Храм Премудрости Божией
            </span>
            . In English, it can be understood to mean Temple of Divine Wisdom.
          </p>
          <p>
            The work has to be holy for people to take it seriously. Care for
            the dead toward revival is spiritual and ritual as well as
            technical: a son taking over care of his father&apos;s body, and
            preparing a place so his own sons can one day take over care for him.
            If you actually understand the Common Task, worship, research, and
            care of the dead are not three hobbies. Research and care for the
            dead are worship.
          </p>
          <p>
            While the temple will serve several purposes, three matter most to
            start. It needs to be a religious gathering center, a home base from
            which missionaries go out to the four corners of the world. I am
            working with the Mormon Transhumanist Association to gather people
            ready to take that mission up. It needs to be a research facility for
            the science the Task requires. I am working with research nonprofits
            in biotech toward that.
          </p>
          <p>
            And most urgent, because I love my father and he is growing older: it
            needs to be a place to store the dead, with the stability, faith, and
            conviction only a church or a temple can provide. This is so I can
            take over care of his body when the time comes, and so my sons can
            take over care for me.
          </p>
          <p>
            I work full time at Cryopets, on the frontier of preservation that
            keeps resurrection sooner rather than later on the table. I built the
            world&apos;s largest cryosleep waitlist. That work shows me
            where the tech is, where the industry fails, and why the best care
            will need both financial and religious incentive.
          </p>
          <p>
            Those three uses have to live in one place, and they have to start
            somewhere real. Unless I can get a lot more resources quickly, it
            will probably be a warehouse with storage, a minimum lab, and
            spiritual life held in that same building. New cryosleep efforts and
            science need a home that is serious about patient safety. I want a
            Temple of Divine Wisdom to be that home. If we do not have a
            physical place where sons are religiously caring for their fathers,
            so that my father and I, and my sons after us, have somewhere safe
            to go, we will have treated life as a joke.
          </p>
          <p>
            With the fellowship, I launch now: I formally announce that I am
            building the first Temple of Divine Wisdom to store the dead for the
            resurrection, and I push to have it in operation by the 2,000 year
            anniversary of the resurrection of Jesus Christ. In that near term I
            secure a real site, stand up storage and patient-safety basics, and
            gather the first missionary and research cohorts. Without the
            fellowship, the work continues, but through other people&apos;s
            organizations. I do not yet have the connections or the resources to
            launch this on my own, and building those up takes time.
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
            and I just want to call them out.
          </p>
          <p>
            This is early. I do not have a thousand members, a few million
            dollars in my pocket, or a building yet. I am a member of the
            organizations where this work already lives, but in a supporting
            role, not a leadership one. I intend to found this church and temple,
            but I do not yet have the connections or resources to launch them on
            my own. I am still very early. Ten years from now it will still be
            early. But this work cannot wait. I will do everything I can as soon
            as I can.
          </p>
          <p>
            This application is a bet to move faster than I can alone. With the
            support of the Thiel Fellowship, I can take the loud path now and
            announce the temple properly. Without it, I will keep working as I
            have been: inside organizations where I am a supporting member. My
            conviction does not change. The timeline for launching the church and
            temple does.
          </p>
          <p>
            I am 22, and I work with people five to twenty years older than me.
            Some of them see a kid. The harder truth is that many of the older
            people in these rooms are scared: scared that full commitment to
            resurrection will scare off the scientists, or that full commitment
            to the science will scare off the religious. I think they are wrong.
            You do what is true, and you lose who you lose.
          </p>
          <p>
            Yes, a 22-year-old saying he will start a church to make the
            resurrection real sounds bonkers. I own that. When people say you
            cannot overcome death, the answer is not an apology. The answer is
            yes, we can. When they say you cannot exist forever, the answer is
            yes, we can. Eternity is the only scale that is good enough for my
            father and my sons. Death is not okay. We need an eternity of joy
            reunited, eternal progress, and worlds without end.
          </p>
          <p>
            The work has hard walls. Through the American Biostasis Foundation I
            have already seen nightmares I expect at the temple: not being able
            to get funding, people not willing to face death, scientists who will
            not sit with believers, believers who think revival is already
            handled by God alone. Cryonicists are often not focused enough on
            bringing the dead back as a human family. Religious people often do
            not give atheists enough credit for actually working on problems
            instead of waiting on a mystical fix. Uniting these worlds is hard.
          </p>
          <p>
            Money matters less than the right people, devout people. Economies
            can collapse where missions survive. Mormon history is broke people
            with a mission building far more than rich people with none.
            Real membership in this church will mean consecration: time, talents,
            money, basically everything. Professed belief will be common; real
            consecration will not.
          </p>
          <p>
            The hardest part of this work is that it is personal. It is a
            personal challenge to prepare to take responsibility for my
            father&apos;s body. I love him. It is a tall order for me to ask him
            to be without his father for a long time, and I sometimes wonder if I
            should take that responsibility on myself instead of asking it of
            him. I am glad it is not something I will have to place on my sons.
            The burden of care is far lighter than that of distance.
          </p>
          <p>
            Where the work has been easiest is at Cryopets and the Mormon
            Transhumanist Association. Ordinary people hate death more than they
            admit, and many religious people will do physical work when they see
            real progress aligned with their beliefs.
          </p>
          <p>
            I understand this feels impossible. It may still fail. Maybe I die
            before I get far enough. Maybe there are never enough of us. Then
            death wins. If there is a God, we answer for not working on what we
            should have. If there is not, that failure leaves us doomed to
            entropy. Even then, I would rather die working on this than live
            having never touched it.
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
            I mean to found the Church of Cosmism, declare the Common Task, and
            build the first Temple of Divine Wisdom. I am ambitious. I am
            serious. I am committed to this no matter what. I know this sounds
            impossible. My certainty comes from my love for my family.
          </p>
          <p>
            I love my father. I love the sons I will raise. This is so I can take
            responsibility for my father&apos;s body, and so my sons can take
            over care for me, and so we can all be reunited. I hope I can do this
            not just for my family, but for every family: for every father and
            son, and every mother and daughter.
          </p>
          <p>
            If there is going to be a resurrection that is not magic, it will be
            this kind of work: religion and science, care for the dead, and
            sons who will not quit on their fathers. Whether you are religious
            or atheist, if you do not make plans for your father the way I am
            making plans for mine, it is unreasonable to expect to see him
            again. If you love him, this is what you should be working on.
          </p>
          <p>
            Jesus Christ rose from the dead. And I will spend my whole life
            ensuring that my father, my sons, my family, and even you, will rise
            from the dead as well. That is what love asks of us. We are up
            against impossible circumstances, so may God save us all, or at
            least help us save each other.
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
