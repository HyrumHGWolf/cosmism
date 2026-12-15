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
            People at church think I am crazy for what I do. People at work think
            I am out of my mind for what I believe. I am prepared to sacrifice
            everything for this. Nothing will stop it. It is my life&apos;s
            mission. This is for my father. This is for my sons. This is it.
          </p>
          <p>
            I try to see this as a gift, but it often feels more like a burden.
            I&apos;m working on it because if I don&apos;t, I&apos;m not
            convinced anyone ever will. If I wait for someone better positioned
            to take it up, it will not save my father, and is unlikely to save
            me.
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
            that time, I have yet to find a church that has taken upon itself the
            responsibility of bringing about the resurrection of the dead through
            tangible, measurable means. I plan to establish one: the Church of
            Cosmism.
          </p>
          <p>
            I don&apos;t intend to give up my own religious beliefs to build this
            church, nor do I expect anyone else to give up theirs. What I hope to
            offer people is an increase in faith. A more perfect brightness of
            hope from actually doing something. If we believe we will one day be
            reunited with the people we love, why aren&apos;t we working towards
            that reunion today?
          </p>
          <p>
            I&apos;ve given some thought to whether this should be a company or a
            nonprofit. Neither makes much sense to me. What the task needs is
            people who are religiously devoted, even fanatic.
          </p>
          <p>
            Look at what the early Mormons accomplished through consecration.
            These were broke saints who gave what little they had, whether that
            was their time, money, possessions, ability to work, or all of the
            above. They went on to build a state, a global church, and one of the
            largest capacities for humanitarian work anywhere in the world.
            Through that same system I hope to bring about the resurrection.
          </p>
          <p>The task begins with a church.</p>
          <p>
            Today the world treats death as both necessary and impossible to
            overcome. Religion has gotten too comfortable sitting in cushy pews
            and talking about what is to come. Many mistake this inactivity for
            faith. I see it as evidence of just how little faith we have. Science
            and longevity often refuse faith on principle. Yet this work, the
            work that matters, requires faith. We have to believe in something
            the zeitgeist calls impossible.
          </p>
          <p>
            Almost all of what gets called progress on death today is a lie,
            intentional or otherwise. The idea of living longer has become a
            powerful narrative used to peddle supplements and stoke cap tables.
            None of it will save my father, or yours.
          </p>
          <p>
            I want my father to live. I imagine most sons do. At some point I
            will have to lay my dad to rest. I have a hard time understanding why
            more people aren&apos;t willing to dedicate their lives to making
            that rest temporary.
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
            humanity&apos;s Common Task. I do not claim to have come up with this
            Task. Much of it can already be found in the religious beliefs of
            people throughout history.
          </p>
          <p>
            Below is how I would define the Common Task today. I expect our
            theology to develop as the church grows, and I see little reason to
            try and settle every theological question before we have even
            established the work.
          </p>
        </div>

        <article className={styles.declarationSheet} aria-label="Formal declaration">
          <p className={styles.declarationLabel}>Formal declaration</p>
          <h3 className={styles.declarationTitle}>The Common Task</h3>
          <div className={styles.declarationBody}>
            <p>We do hereby declare the Common Task of Cosmism:</p>
            <p>
              We believe the highest duty of man, both moral and scientific, is
              to replenish the earth, sustain the living, and restore the dead.
              Death is the adversary of mankind, and we hold that it is
              man&apos;s highest duty and obligation to overcome it. We undertake
              this labor on behalf of all who have lived and all who shall yet
              live. Such is our Common Task.
            </p>
            <p>
              We invite all people to unite in the work of resurrection and in
              the exaltation of the human family. Let no distinction of
              nationality, wealth, station, or denomination stand between men in
              the performance of this duty. The dead belong to us all.
            </p>
            <p>
              We believe in the eternal progress of man. In seeking the means by
              which our dead may be restored, we must also become a people worthy
              of their restoration. We cannot undertake a work of universal
              resurrection while continuing to live at the expense of one
              another. Selflessness, brotherhood, and a proper regard for the
              lives of our fellow men are requisite to the accomplishment of the
              Task.
            </p>
            <p>
              We affirm that man has a duty to cultivate and govern nature, even
              the weather and, in due course, the heavens themselves. The earth
              can not be the only habitation of life. As the generations of man
              are restored, we must provide for their habitation and
              perpetuation throughout the cosmos.
            </p>
            <p>
              In conscious life we find the nucleus of the universe. Humanity,
              being possessed of consciousness, is both an instrument and an
              organ of the universe itself. Through us, matter has come to know
              matter, to love, and to exercise moral judgment. Were the universe
              deprived of all conscious life, it would remain unfinished and
              devoid of purpose.
            </p>
            <p>
              We acknowledge science as the instrument of resurrection and
              religion as its inspiration and moral compass. We consider it
              insufficient to profess a belief in the resurrection of the dead
              without concerning ourselves with the means by which it may be
              brought about. It is a duty of the living, and we accept it as
              such.
            </p>
            <p>
              We condemn the needless destruction of life, oppression, and the
              exploitation of man by man. Let the wealth, knowledge, and labor
              now given to our mutual destruction be consecrated to the Common
              Task. Let no generation have greater claim upon its blessings than
              another.
            </p>
            <p>
              In this, life itself is the highest law to which we are answerable.
            </p>
            <p>
              To all of which we affirm and swear, in heart and mind, wealth and
              time, for this life and every life to come.
            </p>
          </div>
        </article>

        <div className={styles.prose}>
          <p>
            While much of this philosophy is built on Fedorov&apos;s work, I
            still have more study ahead, including Russian and the Orthodox depth
            in his own pages. My Mormon upbringing has served as a sufficient
            foundation for the start of my work though. After two years on a
            mission with teachers and thinkers of my faith, I have found a great
            conviction that we are meant to become like God, and that the
            frontier of building the kingdom still matters.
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
            the dead. Fedorov saw no reason for the work of scientists and
            artists to be separate from that of the religious. In his temple,
            sons would study their fathers and the very forces of nature that had
            taken their lives, with the intention of putting those forces to use
            in restoring them.
          </p>
          <p>
            Fedorov is admittedly difficult to read. My interest here is in the
            physical place he wanted built for the resurrection. In Russian he
            named it{" "}
            <span lang="ru" className={styles.ru}>
              Храм Премудрости Божией
            </span>
            . In English, it can be understood to mean Temple of Divine Wisdom.
          </p>
          <p>
            This work both is and has to be holy to work. Care for the dead
            toward revival is as much a spiritual and ritual practice as it is a
            technical one: a son taking over care of his father&apos;s body, and
            preparing a place so his own sons can one day take over care for him.
            If you actually understand the Common Task, worship, research, and
            care of the dead are not three separated works. Research and care for
            the dead are one worship.
          </p>
          <p>
            While the temple will serve several purposes, three matter most to
            start. It needs to be a religious gathering center, a home base from
            which missionaries go out to the four corners of the world. I am
            working with the Mormon Transhumanist Association to gather people
            ready to take up that mission. It needs to be a research facility for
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
            world&apos;s largest cryosleep waitlist. Working in the industry has
            given me a good idea of what I would and would not be comfortable
            subjecting my own father to. I believe there must be a religious
            nature to provide adequate care for the dead. That is wholly missing
            from the industry today.
          </p>
          <p>
            I don&apos;t intend to build three separate institutions. Unless I
            can get a lot more resources quickly, it will probably start as a
            plain building with storage, a minimum lab, and spiritual life held
            in one place. New cryosleep efforts and science need a home that is
            serious about patient safety. I want a Temple of Divine Wisdom to be
            that home.
          </p>
          <p>
            If we do not have a physical place where sons are religiously caring
            for their fathers, so that my father and I, and my sons after us,
            have somewhere safe to go, we will have treated life as a joke.
          </p>
          <p>
            With the fellowship, I believe I can begin gathering the founding
            members of the Church of Cosmism immediately. I will formally
            announce my intention to build the first Temple of Divine Wisdom and
            work to have it in operation by the 2,000-year anniversary of the
            resurrection of Jesus Christ. My first priorities will be gathering
            the right people, securing a building, and making it a place where I
            would be comfortable entrusting the care of my own father.
          </p>
          <p>
            I will build this church and temple whether or not I receive the
            fellowship. As it stands today, I am building the relationships and
            financial means to do so through my work in other organizations.
            However it may take me several more years to put myself in a position
            to launch independently. Those are years I would much rather spend
            building the temple, particularly while my father is still healthy.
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
            dollars in my pocket, or a building yet. Most of my time right now is
            spent helping other people build their organizations. I am learning a
            great deal doing that while developing the relationships and
            financial means to establish the church. I intend to have it built
            while my father is still alive.
          </p>
          <p>
            I am under no impression that the money from the Thiel Fellowship
            will be enough to build a temple. Much of the value I see in the
            fellowship is in the people it would put me in a room with. I believe
            I could begin gathering the most critical founding members of the
            church immediately. Otherwise, it may take me several more years to
            get there on my own. Either way, I intend to build it.
          </p>
          <p>
            I am 22. Most of the people I work with are anywhere from five to
            twenty years my senior, and to some of them I am still a kid. Much of
            my work has been with people who hold very different beliefs from my
            own. In my conversations with them, there is often a concern about
            how something will be received by either the scientific or the
            religious community. I have little interest in building an
            organization that has to be careful about how much it talks about the
            resurrection of the dead. If that costs us, so be it.
          </p>
          <p>
            Yes, a 22-year-old saying he will start a church to make the
            resurrection real sounds bonkers. I own that. When people say we
            cannot raise the dead, the answer is yes, we can. When they say we
            cannot live forever, the answer is yes, we can. And we have a moral
            obligation to do both. Eternity is the only scale that is good enough
            for my family. Death is not okay. We need an eternity of joy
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
            instead of waiting on a mystical fix.
          </p>
          <p>Uniting these worlds is hard.</p>
          <p>
            There is also the question of what happens to the people in our care
            long after I am gone. I cannot ask someone to entrust their father to
            a temple that will fall apart with the death of its founder. The
            church will need to be financially sound, have competent people
            caring for the dead, and have a means of passing that responsibility
            from one generation to the next. We also cannot let our faith in the
            resurrection get in the way of being truthful about the quality of
            our preservation or the limitations of our science.
          </p>
          <p>
            Money matters less than the right people, devout people. Economies
            can collapse where missions survive. Mormon history is broke people
            with a mission building far more than rich people with none. Real
            membership in this church will mean voluntary consecration: time,
            talents, money, basically everything. Professed belief will be
            common; real consecration will not. I expect finding the first few
            genuinely consecrated members to be much harder than finding hundreds
            who agree with our theology.
          </p>
          <p>
            The hardest part of this work for me is a personal one. In asking my
            father to entrust the care of his body to me, I am asking him to
            accept that he may be resurrected long before his own father. We
            intend to restore them both, but the work we do today will bring
            resurrection much closer for those we are able to preserve. I love my
            father, and he loves his. Who am I to ask him to endure that
            separation when I am reluctant to endure it myself? I sometimes
            wonder whether the line of preservation in my family should begin
            with me rather than him. I am glad this is not a decision I intend to
            leave my sons with. The burden of care is far lighter than that of
            distance.
          </p>
          <p>
            Where the work has been easiest is at Cryopets and the Mormon
            Transhumanist Association. At Cryopets I built the world&apos;s
            largest cryosleep waitlist. Through the MTA I have been working to
            gather religious people interested in much of the same work. Ordinary
            people hate death more than they admit, and many religious people
            will do physical work when they see real progress aligned with their
            beliefs. I have spent much of my career learning how to reach these
            people, and I intend to put that experience to use in building the
            church.
          </p>
          <p>
            I have considered what it means for me to spend my entire life on
            this and fail. I may very well die having accomplished relatively
            little towards the resurrection of my father. But I cannot imagine
            standing before God and explaining why I spent my life doing
            something else. And if there is no God, we have even more reason to
            concern ourselves with overcoming death, because there is nobody
            coming to do it for us. I would rather give my life to the Common
            Task and fail than have never undertaken it.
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
            responsibility for my family, and so my children can take of theirs,
            and so we can all be reunited. I hope I can do this not just for us,
            but for every family: for every father and son, and every mother and
            daughter.
          </p>
          <p>
            If there is going to be a resurrection that is not magic, it will be
            this kind of work: religion and science, care for the dead, and sons
            who will not quit on their fathers. Whether you are religious or
            atheist, if you do not make plans for your family the way I am making
            plans for mine, it is unreasonable to expect to see them again. If
            you love him, this is what you should be working on.
          </p>
          <p>
            Jesus Christ rose from the dead. And I will spend my whole life
            ensuring that my father, my sons, my family, and even you, will rise
            from the dead as well. That is what love asks of us. We are up
            against impossible circumstances, so may God save us all, or at least
            help us save each other.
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
