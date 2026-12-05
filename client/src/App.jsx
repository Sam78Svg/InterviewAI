import { useEffect, useRef, useState } from "react";

const navigation = [
  ["Work", "#experience"],
  ["Process", "#process"],
  ["Capabilities", "#topics"],
  ["Team", "#community"],
  ["Contact", "#contact"],
];

const benefits = [
  {
    number: "01",
    title: "Set your target role",
    description:
      "Shape each session around your target role, experience, skills, and preferred difficulty.",
  },
  {
    number: "02",
    title: "Choose your interview",
    description:
      "Switch between technical, behavioral, and HR-style questions as your preparation needs change.",
  },
  {
    number: "03",
    title: "Learn from each answer",
    description:
      "Review feedback, notice your strengths, and find the next area to improve.",
  },
];

const steps = [
  ["01", "Set your interview", "Choose a role, experience level, and skills."],
  ["02", "Pick a format", "Focus on technical, behavioral, or HR questions."],
  [
    "03",
    "Answer in your own words",
    "Take each question at a time and explain your thinking.",
  ],
  [
    "04",
    "Review AI feedback",
    "See useful notes on your answer and areas to improve.",
  ],
  [
    "05",
    "Track your progress",
    "Return to past sessions and build on what you learned.",
  ],
];

const topics = [
  {
    type: "FOUNDATIONS",
    title: "JavaScript",
    description: "Get comfortable with the language that powers the web.",
    symbol: "{ }",
    style: "bg-violet-100 text-violet-800",
  },
  {
    type: "USER INTERFACES",
    title: "React",
    description: "Explore components, state, and thoughtful UI decisions.",
    symbol: "✳",
    style: "bg-sky-100 text-sky-800",
  },
  {
    type: "SERVER SIDE",
    title: "Backend",
    description: "Talk through APIs, data, and the systems behind an app.",
    symbol: "◈",
    style: "bg-emerald-100 text-emerald-800",
  },
  {
    type: "BIG PICTURE",
    title: "System design",
    description: "Practice breaking down problems into clear, sturdy parts.",
    symbol: "⌘",
    style: "bg-amber-100 text-amber-900",
  },
  {
    type: "HOW YOU THINK",
    title: "Problem solving",
    description: "Make your reasoning easy to follow, one step at a time.",
    symbol: "↗",
    style: "bg-rose-100 text-rose-800",
  },
  {
    type: "YOUR STORY",
    title: "Behavioral",
    description: "Prepare to share the experiences that shaped your work.",
    symbol: "“",
    style: "bg-teal-100 text-teal-900",
  },
];

const audiences = [
  {
    number: "01",
    title: "Starting out",
    description: "Build a steady foundation before your first big interview.",
    tag: "EARLY CAREER",
  },
  {
    number: "02",
    title: "Making a change",
    description:
      "Get ready to bring your experience into a new role or direction.",
    tag: "CAREER MOVERS",
  },
  {
    number: "03",
    title: "Going further",
    description:
      "Sharpen how you explain the work and ideas you already know well.",
    tag: "EXPERIENCED CANDIDATES",
  },
];

const eyebrowClass =
  "mb-5 flex items-center gap-2.5 text-[0.65rem] font-bold tracking-[0.15em] text-slate-500";
const headingClass =
  "text-balance font-display text-[clamp(2.5rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.075em] text-slate-950 max-[380px]:text-[clamp(2rem,9vw,2.45rem)]";
const sectionLeadClass =
  "mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-600";
const sectionShellClass = "scroll-mt-24 px-5 py-24 sm:px-8 md:py-32 lg:px-[5%]";

function Eyebrow({ children, centered = false }) {
  return (
    <p className={`${eyebrowClass} ${centered ? "justify-center" : ""}`}>
      <span className="size-2 shrink-0 rounded-full bg-violet-600" />
      {children}
    </p>
  );
}

function SectionHeading({ label, children, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow centered>{label}</Eyebrow>
      <h2 className={headingClass}>{children}</h2>
      <p className={sectionLeadClass}>{description}</p>
    </div>
  );
}

function Brand({ onClick },fontColor) {
  return (
    <a
      className={`whitespace-nowrap font-display text-2xl font-extrabold tracking-[-0.09em] ${fontColor}`}
      href="#home"
      onClick={onClick}
      aria-label="InterviewAI home"
    >
      interview<span className="tracking-[-0.07em]">AI</span>
      <i className="text-orange-500 not-italic">.</i>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const navigationBreakpoint = window.matchMedia("(max-width: 900px)");
    const closeMenu = () => setMenuOpen(false);

    navigationBreakpoint.addEventListener("change", closeMenu);
    return () => navigationBreakpoint.removeEventListener("change", closeMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleOutsidePointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        className="fixed -top-20 left-3 z-50 rounded-lg border border-violet-500 bg-white px-4 py-3 font-semibold text-slate-950 shadow-lg transition-transform focus:top-3"
        href="#main-content"
      >
        Skip to main content
      </a>
      <header
        className="fixed inset-x-0 top-0 z-30 flex h-18 items-center justify-between border-b border-white/80 bg-white/90 px-5 text-slate-900 shadow-sm backdrop-blur-xl max-[380px]:px-3.5 nav:grid nav:h-22 nav:grid-cols-[1fr_auto_1fr] nav:gap-7 nav:px-[5%]"
        ref={headerRef}
      >
        <Brand onClick={closeMenu} fontColor="text-slate-950" />
        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute right-3 top-[calc(100%+0.5rem)] z-30 max-h-[calc(100svh-6rem)] w-[calc(100vw-1.5rem)] flex-col gap-0 overflow-y-auto overscroll-contain rounded-3xl border border-white/80 bg-white/95 p-5 text-slate-900 shadow-2xl backdrop-blur-xl max-sm:right-3.25 max-sm:w-[calc(100vw-26px)] nav:static nav:flex nav:max-h-none nav:w-auto nav:flex-row nav:items-center nav:justify-self-center nav:gap-[clamp(1.125rem,2.7vw,2.875rem)] nav:overflow-visible nav:rounded-none nav:border-0 nav:bg-transparent nav:p-0 nav:shadow-none nav:backdrop-blur-none`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <div className="mb-4 flex justify-between gap-4 text-[0.55rem] font-bold tracking-[0.13em] text-slate-500 nav:hidden">
            <span>PREPARE FOR WHAT&apos;S NEXT</span>
            <span>INTERVIEWAI · AI MOCK INTERVIEWS</span>
          </div>
          {navigation.map(([label, href], index) => (
            <a
              className="grid grid-cols-[2.1875rem_1fr_1.25rem] items-center rounded-lg border-t border-slate-100 py-4 font-display text-lg font-semibold text-slate-800 transition-colors hover:bg-violet-50 hover:text-orange-600 focus-visible:text-orange-600 nav:flex nav:border-0 nav:py-2 nav:font-sans nav:text-sm nav:hover:bg-transparent"
              href={href}
              onClick={closeMenu}
              key={href}
            >
              <span className="text-xs text-violet-700 nav:hidden">
                0{index + 1}
              </span>
              <span>{label}</span>
              <span
                className="text-right text-orange-700 nav:hidden"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          ))}
          <a
            className="mt-4 flex items-center justify-between rounded-full bg-violet-700 px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-violet-800 nav:hidden"
            href="#topics"
            onClick={closeMenu}
          >
            Explore interview topics <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="flex items-center gap-3 nav:justify-self-end">
          <a
            className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-xl border border-violet-700 bg-violet-700 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-lg max-[380px]:px-2.5 sm:px-5"
            href="#topics"
            aria-label="Get started with interview practice"
          >
            Get started{" "}
            <span
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
          <button
            className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-violet-50 nav:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`h-px w-4.5 bg-current transition-transform ${
                menuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-4.5 bg-current transition-transform ${
                menuOpen ? "-translate-y-1] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section
          className="relative flex min-h-176 h-[min(100svh,65rem)] items-end overflow-hidden bg-[radial-gradient(ellipse_at_75%_32%,#c9f4e2_0%,#e4e6ff_35%,transparent_68%),linear-gradient(135deg,#fffdf6,#fff7ed)] text-slate-950"
          id="home"
          aria-label="Welcome to InterviewAI"
        >
          <div
            className="pointer-events-none absolute right-[-8%] top-[12%] aspect-square w-[min(62vw,42rem)] rounded-full bg-linear-to-br from-lime-200 via-teal-200 to-violet-300 opacity-80 shadow-[inset_-2rem_-2rem_5rem_rgba(54,73,125,0.12),0_0_6rem_rgba(145,163,219,0.22)] max-md:right-[-42%] max-md:top-[14%] max-md:w-[110vw]"
            aria-hidden="true"
          >
            <div className="absolute inset-[12%] rounded-full border border-white/60" />
            <div className="absolute inset-[24%] rounded-full border border-white/50" />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#fffdf6]/90 via-[#fffdf6]/45 to-transparent max-md:bg-linear-to-b max-md:from-[#fffdf6]/35 max-md:via-transparent max-md:to-[#fffdf6]/90" />
          <div className="relative z-10 w-full px-5 pb-28 sm:px-8 md:pb-32 lg:px-[5%]">
            <Eyebrow>AI MOCK INTERVIEWS · PRACTICE WITH PURPOSE</Eyebrow>
            <h1 className="mb-7 font-display text-[clamp(3.4rem,9.5vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.08em] text-slate-950">
              YOUR NEXT
              <br />
              INTERVIEW
              <br />
              <em className="font-serif font-normal tracking-[-0.07em]">
                STARTS HERE.
              </em>
            </h1>
            <div className="flex max-w-296 flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <p className="m-0 max-w-100 text-[0.95rem] leading-7 text-slate-700">
                Practice role-specific technical, behavioral, and HR interviews,
                find your words, and meet your next opportunity with confidence.
              </p>
              <a
                className="group inline-flex min-h-12 items-center justify-center gap-5 rounded-full border border-white/80 bg-white px-6 text-sm font-bold text-slate-950 shadow-lg shadow-slate-900/5 transition hover:-translate-y-0.5 hover:bg-violet-100"
                href="#experience"
              >
                Explore the experience{" "}
                <span
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
          <span className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 text-[0.55rem] font-bold tracking-[0.18em] text-slate-600 [writing-mode:vertical-rl] md:block">
            ROLE-BASED · TEXT-FIRST · AI-POWERED
          </span>
          <a
            className="absolute bottom-7 right-5 z-10 flex items-center gap-3 text-[0.58rem] font-bold tracking-[0.16em] text-slate-600 md:right-[5%]"
            href="#experience"
            aria-label="Scroll to experience"
          >
            <span className="h-px w-7 bg-orange-500" />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className={sectionShellClass} id="experience">
          <SectionHeading
            label="THE EXPERIENCE"
            description="InterviewAI is designed to help you prepare for technical, behavioral, and HR interviews with questions shaped around your target role and experience."
          >
            Prepare for your next
            <br />
            <em className="font-serif font-normal tracking-[-0.06em]">
              interview.
            </em>
          </SectionHeading>
          <article className="mx-auto mt-14 grid max-w-6xl overflow-hidden rounded-3xl bg-violet-50 nav:grid-cols-[1.1fr_0.9fr]">
            <div
              className="relative flex min-h-92 items-center justify-center overflow-hidden bg-linear-to-br from-teal-300 via-sky-200 to-violet-300 p-7 text-slate-950 nav:min-h-[clamp(20rem,48vw,26.25rem)]"
              aria-label="Illustration of a practice question"
            >
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]" />
              <div className="absolute inset-[-30%] rounded-full border border-white/50" />
              <div className="absolute inset-[4%] rounded-full border border-white/40" />
              <div className="absolute left-5 right-5 top-6 z-10 flex justify-between gap-4 text-[0.55rem] font-bold tracking-[0.12em] text-slate-700 sm:left-8 sm:right-8">
                <span>INTERVIEWAI / MOCK INTERVIEW</span>
                <span>SESSION 01 · QUESTION 01</span>
              </div>
              <div className="relative z-10 flex size-52 flex-col items-center justify-center rounded-full border border-white/80 bg-white/40 text-center shadow-xl shadow-violet-900/10 backdrop-blur sm:size-60">
                <span className="text-[0.55rem] font-bold tracking-[0.13em] text-slate-700">
                  FRONTEND DEVELOPER
                </span>
                <strong className="mt-3 font-display text-3xl font-extrabold leading-none tracking-[-0.07em]">
                  Think it
                  <br />
                  through.
                </strong>
                <span className="mt-3 size-1.5 rounded-full bg-violet-600" />
              </div>
              <div className="absolute bottom-[10%] right-[6%] z-20 w-[min(16rem,65%)] -rotate-3 rounded-xl border border-white/70 bg-white/90 p-4 text-slate-900 shadow-xl backdrop-blur">
                <span className="text-[0.55rem] font-bold tracking-wider text-violet-700">
                  TECHNICAL · JAVASCRIPT
                </span>
                <p className="mb-0 mt-2 font-display text-sm font-bold">
                  How would you explain a closure?
                </p>
              </div>
              <span className="absolute bottom-7 left-7 z-10 text-[0.55rem] font-bold leading-relaxed tracking-widest text-slate-700">
                YOUR SPACE
                <br />
                TO PRACTICE
              </span>
            </div>
            <div className="self-center p-8 sm:p-12 lg:p-16">
              <Eyebrow>YOUR NEXT MOCK INTERVIEW</Eyebrow>
              <h3 className="font-display text-[clamp(2.3rem,4vw,4rem)] font-extrabold leading-none tracking-[-0.075em] text-slate-950">
                Practice for
                <br />
                <em className="font-serif font-normal tracking-[-0.06em]">
                  what&apos;s next.
                </em>
              </h3>
              <p className="mt-5 text-[0.95rem] leading-7 text-slate-600">
                Choose an interview type, work through relevant questions, and
                get a clearer picture of how you can improve. The first
                milestone focuses on text-based sessions before voice and resume
                features.
              </p>
              <a
                className="mt-5 inline-flex items-center gap-2 border-b border-slate-900 pb-1.5 text-sm font-bold text-slate-900 transition-colors hover:border-violet-600 hover:text-violet-700"
                href="#process"
              >
                See how it works <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className="relative overflow-hidden bg-linear-to-br from-violet-100 via-fuchsia-50 to-teal-100 text-slate-950">
          <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-32 lg:px-[5%]">
            <div className="self-center">
              <Eyebrow>A BETTER WAY TO PREPARE</Eyebrow>
              <h2 className="font-display text-[clamp(2.8rem,5vw,4.8rem)] font-extrabold leading-none tracking-[-0.075em] text-slate-950">
                Find your
                <br />
                <em className="font-serif font-normal tracking-[-0.06em]">
                  own rhythm.
                </em>
              </h2>
              <p className="mt-5 max-w-sm leading-7 text-slate-700">
                Configure a mock session for the role you want and turn each
                answer into a useful next step.
              </p>
            </div>
            <div className="divide-y divide-violet-300/70 border-y border-violet-300/70">
              {benefits.map((benefit) => (
                <article
                  className="grid grid-cols-[2.5rem_1fr_1.5rem] items-start gap-4 py-7 sm:gap-5"
                  key={benefit.number}
                >
                  <span className="pt-1 text-xs font-bold text-violet-800">
                    {benefit.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-display text-xl font-bold tracking-tight text-slate-950">
                      {benefit.title}
                    </h3>
                    <p className="m-0 max-w-lg text-sm leading-6 text-slate-700">
                      {benefit.description}
                    </p>
                  </div>
                  <span
                    className="text-right text-xl text-violet-700"
                    aria-hidden="true"
                  >
                    ✳
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${sectionShellClass} bg-white`} id="process">
          <SectionHeading
            label="THE PROCESS"
            description="From interview setup to feedback, each stage is designed to help you practice with intention."
          >
            A little practice.
            <br />
            <em className="font-serif font-normal tracking-[-0.06em]">
              A lot of possibility.
            </em>
          </SectionHeading>
          <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {steps.map(([number, title, description]) => (
              <article
                className="relative border-t border-violet-200 pt-7"
                key={number}
              >
                <span
                  className="absolute -top-2.5 left-0 size-3 rounded-full border-[3px] border-white bg-violet-600 ring-1 ring-violet-600"
                  aria-hidden="true"
                />
                <span className="absolute -top-6 left-0 text-[0.65rem] font-bold text-violet-700">
                  {number}
                </span>
                <h3 className="mb-3 font-display text-lg font-bold tracking-tight text-slate-950">
                  {title}
                </h3>
                <p className="m-0 max-w-52 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-16 flex max-w-7xl items-center gap-4 text-[0.58rem] font-bold tracking-[0.14em] text-slate-500">
            <span>START WHERE YOU ARE</span>
            <span className="h-px w-12 bg-violet-500" aria-hidden="true" />
            <span>GROW AS YOU GO</span>
          </div>
        </section>

        <section className={sectionShellClass} id="topics">
          <SectionHeading
            label="FIND YOUR FOCUS"
            description="Start with the role you want, then focus on the skills and question types you want to practice."
          >
            Ready for the
            <br />
            <em className="font-serif font-normal tracking-[-0.06em]">
              real questions.
            </em>
          </SectionHeading>
          <div className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, index) => (
              <article
                className={`group flex min-h-92 flex-col overflow-hidden rounded-2xl border border-transparent p-6 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-slate-900/10 ${topic.style}`}
                key={topic.title}
              >
                <div className="flex justify-between gap-3 text-[0.58rem] font-bold tracking-[0.12em] text-slate-600">
                  <span>{topic.type}</span>
                  <span>0{index + 1} / 06</span>
                </div>
                <span
                  className="flex flex-1 items-center justify-center font-serif text-7xl leading-none opacity-75 transition-transform group-hover:scale-105"
                  aria-hidden="true"
                >
                  {topic.symbol}
                </span>
                <div>
                  <h3 className="mb-2 font-display text-2xl font-bold tracking-tight text-slate-950">
                    {topic.title}
                  </h3>
                  <p className="m-0 max-w-[18rem] text-sm leading-6 text-slate-700">
                    {topic.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-[0.6rem] font-bold tracking-[0.15em] text-slate-500">
            ONE QUESTION AT A TIME. ONE STEP CLOSER TO WHAT&apos;S NEXT.
          </p>
        </section>

        <section className={`${sectionShellClass} bg-slate-50`} id="community">
          <SectionHeading
            label="EVERY CAREER CHAPTER"
            description="There's no single way to get interview-ready. Find a starting point that makes sense for you."
          >
            Made for wherever
            <br />
            <em className="font-serif font-normal tracking-[-0.06em]">
              you&apos;re headed.
            </em>
          </SectionHeading>
          <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3">
            {audiences.map((audience) => (
              <article
                className="group flex min-h-92 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-slate-900/5 focus-within:border-violet-300"
                key={audience.number}
              >
                <div className="flex justify-between text-[0.58rem] font-bold tracking-[0.13em] text-slate-500">
                  <span>{audience.tag}</span>
                  <span>{audience.number}</span>
                </div>
                <div
                  className="relative mx-auto my-9 grid size-28 place-items-center rounded-full border border-violet-200 bg-linear-to-br from-teal-200 via-violet-200 to-orange-100 text-violet-950 shadow-md shadow-violet-900/10"
                  aria-hidden="true"
                >
                  <div className="absolute inset-[-0.7rem] rotate-28 rounded-[50%] border border-violet-300/80" />
                  <div className="absolute inset-[-0.7rem] rotate-28 rounded-[50%] border border-teal-400/70" />
                  <span className="font-display text-xl font-extrabold tracking-tight">
                    {audience.number}
                  </span>
                </div>
                <h3 className="mb-2 mt-auto font-display text-2xl font-bold tracking-tight text-slate-950">
                  {audience.title}
                </h3>
                <p className="mb-5 max-w-sm text-sm leading-6 text-slate-600">
                  {audience.description}
                </p>
                <a
                  className="flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-bold text-slate-900 transition-colors hover:text-violet-700"
                  href="#topics"
                  aria-label={`Explore topics for ${audience.title}`}
                >
                  Explore topics{" "}
                  <span
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_110%,#bfefe0_0%,transparent_52%),linear-gradient(135deg,#fff8eb,#f5f2ff)] text-slate-950"
          id="contact"
        >
          <div
            className="pointer-events-none absolute right-[8%] top-[35%] size-[65%] rotate-[-25deg] rounded-full border border-violet-300/50"
            aria-hidden="true"
          >
            <div className="absolute inset-[10%] rotate-12 rounded-full border border-violet-300/40" />
            <div className="absolute inset-[22%] -rotate-6 rounded-full border border-violet-300/30" />
          </div>
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1fr_0.8fr] md:gap-16 md:py-32 lg:px-[5%]">
            <div>
              <Eyebrow>YOUR NEXT STEP</Eyebrow>
              <h2 className="font-display text-[clamp(2.8rem,6.2vw,5.7rem)] font-extrabold leading-none tracking-[-0.075em] text-slate-950">
                Ready to feel
                <br />
                <em className="font-serif font-normal tracking-[-0.06em]">
                  more prepared?
                </em>
              </h2>
              <p className="mt-5 max-w-lg text-[0.95rem] leading-7 text-slate-700">
                Choose a target role and interview type, then work through
                questions one at a time. Your first practice session starts with
                text-based interviews.
              </p>
            </div>
            <div className="relative min-h-92 overflow-hidden rounded-2xl bg-linear-to-br from-lime-100 via-violet-100 to-sky-200 p-7 text-slate-950 sm:p-8">
              <div className="absolute -bottom-28 -right-16 size-80 rounded-full border border-violet-400/30 shadow-[0_0_0_1.5rem_rgba(109,83,151,0.05),0_0_0_3rem_rgba(109,83,151,0.04)]" />
              <span className="relative z-10 text-[0.56rem] font-bold tracking-[0.13em] text-slate-600">
                YOUR NEXT MOCK INTERVIEW STARTS HERE
              </span>
              <div className="relative z-10 mb-5 mt-10 grid size-18 place-items-center rounded-full bg-slate-900 font-display text-xl font-extrabold tracking-tight text-white">
                AI
                <span className="absolute ml-16 -mt-16 text-2xl text-violet-700">
                  ✳
                </span>
              </div>
              <h3 className="relative z-10 mb-6 max-w-xs font-display text-2xl font-bold leading-tight tracking-tight">
                Build confidence one interview at a time.
              </h3>
              <a
                className="relative z-10 inline-flex min-h-11 items-center justify-center gap-4 rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition hover:bg-violet-800"
                href="#topics"
              >
                Explore interview topics <span aria-hidden="true">↗</span>
              </a>
              <span className="absolute bottom-6 right-7 z-10 text-[0.54rem] font-bold tracking-[0.13em] text-slate-600">
                NO PERFECT ANSWERS REQUIRED
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 px-5 pb-6 pt-14 text-white sm:px-8 lg:px-[5%]">
        <div className="mx-auto grid max-w-7xl gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_0.65fr]">
          <div>
            <Brand fontColor="text-white" />
            <p className="my-4 max-w-84] text-sm leading-6 text-slate-300">
              AI-powered mock interviews to help you prepare for the roles you
              want.
            </p>
            <span className="text-[0.58rem] font-bold tracking-[0.14em] text-slate-400">
              PRACTICE WITH PURPOSE.
            </span>
          </div>
          <div className="flex flex-col items-start gap-3">
            <span className="mb-1 text-[0.58rem] font-bold tracking-[0.14em] text-slate-400">
              EXPLORE
            </span>
            {navigation.slice(0, 4).map(([label, href]) => (
              <a
                className="text-sm text-slate-200 transition-colors hover:text-violet-300"
                href={href}
                key={href}
              >
                {label}
              </a>
            ))}
          </div>
          <a
            className="group flex items-start justify-start gap-3 text-[0.58rem] font-bold tracking-[0.14em] text-slate-400 transition-colors hover:text-violet-300 lg:justify-end"
            href="#home"
          >
            BACK TO TOP{" "}
            <span
              className="text-base text-violet-300 transition-transform group-hover:-translate-y-1"
              aria-hidden="true"
            >
              ↑
            </span>
          </a>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 pt-5 text-[0.56rem] font-bold tracking-[0.12em] text-slate-400 sm:flex-row sm:gap-5">
          <span>© {new Date().getFullYear()} INTERVIEWAI</span>
          <span>THOUGHTFUL PRACTICE FOR WHAT&apos;S NEXT</span>
        </div>
      </footer>
    </>
  );
}

export default App;
