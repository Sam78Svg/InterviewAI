import { useEffect, useRef, useState } from "react";

const navigation = [
  ["Work", "/#experience"],
  ["Process", "/process"],
  ["Capabilities", "/capabilities"],
  ["Contact", "/contact"],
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
    color: "violet",
  },
  {
    type: "USER INTERFACES",
    title: "React",
    description: "Explore components, state, and thoughtful UI decisions.",
    symbol: "✳",
    color: "blue",
  },
  {
    type: "SERVER SIDE",
    title: "Backend",
    description: "Talk through APIs, data, and the systems behind an app.",
    symbol: "◈",
    color: "green",
  },
  {
    type: "BIG PICTURE",
    title: "System design",
    description: "Practice breaking down problems into clear, sturdy parts.",
    symbol: "⌘",
    color: "amber",
  },
  {
    type: "HOW YOU THINK",
    title: "Problem solving",
    description: "Make your reasoning easy to follow, one step at a time.",
    symbol: "↗",
    color: "rose",
  },
  {
    type: "YOUR STORY",
    title: "Behavioral",
    description: "Prepare to share the experiences that shaped your work.",
    symbol: "“",
    color: "slate",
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

const commonClasses = {
  brand:
    "whitespace-nowrap font-display text-2xl font-extrabold tracking-[-0.09em] max-[640px]:text-[1.34rem] max-[380px]:text-[1.2rem]",
  brandAccent: "tracking-[-0.07em]",
  brandDot: "text-violet-600 not-italic",
  eyebrow:
    "flex items-center gap-2.5 text-[0.66rem] font-bold tracking-[0.17em] max-[640px]:text-[0.57rem] max-[640px]:tracking-[0.13em]",
  eyebrowLight: "text-slate-600",
  eyebrowDark: "justify-center text-slate-500",
  eyebrowDot: "inline-block size-[7px] shrink-0 rounded-full bg-violet-500",
  eyebrowDotLast: "ml-px bg-violet-700",
  italic: "font-serif font-normal italic tracking-[-0.07em]",
  linkArrow:
    "transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
  sectionHeading: "text-center",
  sectionTitle:
    "my-[23px] font-display text-[clamp(3.1rem,6vw,6.1rem)] font-extrabold leading-[0.99] tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-[17px] max-[640px]:text-[clamp(2.7rem,11vw,4.2rem)] max-[380px]:text-[clamp(2rem,9vw,2.45rem)]",
  sectionLead:
    "mx-auto max-w-[650px] text-pretty text-[1.05rem] leading-[1.75] text-slate-600 max-[640px]:text-[0.91rem] max-[640px]:leading-[1.7]",
  topicCard:
    "group relative flex min-h-[310px] flex-col overflow-hidden rounded-[14px] border border-white/80 p-[25px] pb-[26px] shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg max-[640px]:min-h-[275px] max-[640px]:p-[22px]",
  topicCardColors: {
    violet: "bg-violet-100",
    blue: "bg-sky-100",
    green: "bg-emerald-100",
    amber: "bg-amber-100",
    rose: "bg-rose-100",
    slate: "bg-slate-100",
  },
  topicSymbol:
    "flex flex-1 items-center justify-center font-serif text-[5rem] leading-none [text-shadow:0_8px_35px_#644c9622] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 max-[640px]:text-[4.1rem]",
  topicSymbolColors: {
    violet: "text-violet-700",
    blue: "text-sky-700",
    green: "text-emerald-700",
    amber: "text-amber-800",
    rose: "text-rose-700",
    slate: "text-slate-700",
  },
};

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
      <a className="fixed left-3 top-3 z-[100] -translate-y-[calc(100%+16px)] rounded-lg border border-violet-700 bg-white px-3.5 py-2.5 text-sm font-bold text-[#18171f] shadow-lg transition-transform focus:translate-y-0" href="#main-content">
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-20 grid h-[88px] grid-cols-[1fr_auto_1fr] items-center gap-7 border-b border-violet-100/80 bg-white/90 px-[5%] text-[#18171f] shadow-sm backdrop-blur-xl max-[900px]:flex max-[900px]:h-[76px] max-[900px]:justify-between max-[900px]:px-6 max-[640px]:h-[70px] max-[640px]:px-[14px]" ref={headerRef}>
        <a
          className={commonClasses.brand}
          href="#home"
          onClick={closeMenu}
          aria-label="InterviewAI home"
        >
          interview<span className={commonClasses.brandAccent}>AI</span>
          <i className={commonClasses.brandDot}>.</i>
        </a>
        <nav
          className={`flex items-center justify-self-center gap-[clamp(18px,2.7vw,46px)] max-[900px]:absolute max-[900px]:right-6 max-[900px]:top-[calc(100%+8px)] max-[900px]:z-30 max-[900px]:w-[min(440px,calc(100vw-48px))] max-[900px]:max-h-[calc(100svh-100px)] max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0 max-[900px]:overflow-y-auto max-[900px]:overscroll-contain max-[900px]:rounded-2xl max-[900px]:border max-[900px]:border-white/80 max-[900px]:bg-white/95 max-[900px]:p-6 max-[900px]:text-[#18171f] max-[900px]:shadow-2xl max-[900px]:backdrop-blur-xl max-[640px]:right-[13px] max-[640px]:w-[calc(100vw-26px)] max-[640px]:p-[23px] ${menuOpen ? "max-[900px]:!flex" : "max-[900px]:hidden"}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <div className="hidden max-[900px]:mb-[18px] max-[900px]:flex max-[900px]:justify-between max-[900px]:gap-4 max-[900px]:text-[0.55rem] max-[900px]:font-bold max-[900px]:tracking-[0.13em] max-[900px]:text-slate-500 max-[640px]:text-[0.48rem]">
            <span>PREPARE FOR WHAT&apos;S NEXT</span>
            <span>INTERVIEWAI · AI MOCK INTERVIEWS</span>
          </div>
          {navigation.map(([label, href], index) => (
            <a
              className="inline-flex items-center py-2.5 text-[0.91rem] font-semibold text-slate-700 transition hover:text-violet-700 focus-visible:text-violet-700 min-[901px]:hover:underline min-[901px]:hover:decoration-violet-300 min-[901px]:hover:underline-offset-[7px] min-[901px]:focus-visible:underline min-[901px]:focus-visible:decoration-violet-300 min-[901px]:focus-visible:underline-offset-[7px] max-[900px]:grid max-[900px]:grid-cols-[35px_1fr_20px] max-[900px]:border-t max-[900px]:border-violet-100 max-[900px]:py-[15px] max-[900px]:font-display max-[900px]:text-[1.1rem] max-[900px]:text-[#18171f] max-[900px]:hover:rounded-lg max-[900px]:hover:bg-violet-50 max-[900px]:focus-visible:rounded-lg max-[900px]:focus-visible:bg-violet-50 max-[900px]:active:bg-violet-100 max-[640px]:py-[14px] max-[640px]:text-base group"
              href={href}
              onClick={closeMenu}
              key={href}
            >
              <span className="hidden max-[900px]:block max-[900px]:font-sans max-[900px]:text-[0.64rem] max-[900px]:text-violet-700">0{index + 1}</span>
              <span>{label}</span>
              <span className="hidden text-right text-base text-violet-700 transition-transform max-[900px]:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
          <a className="group hidden max-[900px]:mt-[18px] max-[900px]:flex max-[900px]:items-center max-[900px]:justify-between max-[900px]:rounded-full max-[900px]:bg-violet-700 max-[900px]:px-[18px] max-[900px]:py-[15px] max-[900px]:text-[0.82rem] max-[900px]:font-bold max-[900px]:text-white max-[900px]:transition-colors max-[900px]:hover:bg-violet-800 max-[900px]:active:bg-violet-900 max-[900px]:focus-visible:bg-violet-800" href="/capabilities" onClick={closeMenu}>
            Explore interview topics <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="flex items-center justify-self-end gap-3 max-[380px]:gap-[7px]">
          <a
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-violet-700 bg-violet-700 px-[22px] text-[0.83rem] font-bold text-white transition hover:-translate-y-0.5 hover:border-violet-800 hover:bg-violet-800 hover:shadow-lg active:translate-y-0 active:shadow-sm focus-visible:bg-violet-800 max-[640px]:min-h-11 max-[640px]:gap-2 max-[640px]:px-[13px] max-[640px]:text-[0.69rem] max-[380px]:min-h-[42px] max-[380px]:gap-[7px] max-[380px]:px-[10px] group"
            href="/login"
            aria-label="Get started with interview practice"
          >
            Get started{" "}
            <span className={commonClasses.linkArrow} aria-hidden="true">
              ↗
            </span>
          </a>
          <button
            className={`hidden size-[50px] flex-col items-center justify-center gap-1.5 rounded-full border border-violet-200 bg-white text-[#18171f] transition hover:bg-violet-50 active:scale-95 max-[900px]:flex max-[640px]:size-11 max-[380px]:size-11 ${menuOpen ? "border-violet-400 bg-violet-100 shadow-sm" : ""}`}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className={`h-px w-[18px] bg-current transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-[18px] bg-current transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section
          className="relative flex h-[min(100svh,1040px)] min-h-[760px] items-end overflow-hidden bg-[#fff9f1] text-[#18171f] max-[900px]:min-h-[740px] max-[640px]:h-svh max-[640px]:min-h-[720px] max-[640px]:max-h-[900px]"
          id="home"
          aria-label="Welcome to InterviewAI"
        >
          <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_76%_34%,#ddd6fe_0%,#e0f2fe_32%,transparent_62%),radial-gradient(ellipse_at_38%_100%,#ffedd5_0%,transparent_45%),#fff]" aria-hidden="true">
            <div className="absolute -bottom-[45%] -right-[8%] h-[90%] w-[74%] rotate-[-13deg] bg-[linear-gradient(#8b5cf61a_1px,transparent_1px),linear-gradient(90deg,#8b5cf61a_1px,transparent_1px)] bg-[size:76px_76px] [mask-image:linear-gradient(transparent,#000_32%,transparent_87%)]" />
            <div className="absolute right-[10%] top-[13%] aspect-square w-[min(46vw,630px)] rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff_0%,#fef3c7_12%,#f9a8d4_34%,#a78bfa_67%,#7dd3fc_100%)] opacity-80 shadow-[0_0_80px_#a78bfa55] max-[900px]:right-[-7%] max-[900px]:top-[17%] max-[900px]:w-[68vw] max-[640px]:right-[-43%] max-[640px]:top-[16%] max-[640px]:w-[113vw]" />
            <div className="absolute right-[-21%] top-[39%] z-[1] h-[29%] w-[116%] rotate-[-20deg] rounded-[50%] border border-violet-500/30 max-[640px]:right-[-65%] max-[640px]:top-[37%] max-[640px]:h-[29%] max-[640px]:w-[170%]" />
            <div className="absolute right-[-24%] top-[35%] z-[1] h-[42%] w-[122%] rotate-[-20deg] rounded-[50%] border border-orange-400/25 max-[640px]:right-[-68%] max-[640px]:top-[33%] max-[640px]:h-[42%] max-[640px]:w-[176%]" />
            <div className="absolute -bottom-[45%] right-0 h-[70%] w-[70%] bg-fuchsia-300/50 blur-[140px]" />
          </div>
          <div className="relative z-[2] w-full px-[5%] pb-[8.5%] max-[900px]:px-6 max-[640px]:px-[22px] max-[640px]:pb-28">
            <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowLight}`}>
              <span className={commonClasses.eyebrowDot} /> AI MOCK INTERVIEWS ·
              PRACTICE WITH PURPOSE
            </p>
            <h1 className="my-6 font-display text-[clamp(4.3rem,9.5vw,9.1rem)] font-extrabold leading-[0.89] tracking-[-0.083em] max-[900px]:text-[clamp(4.2rem,12vw,7.3rem)] max-[640px]:my-[23px] max-[640px]:mb-[25px] max-[640px]:text-[clamp(3.2rem,14.5vw,5.6rem)] max-[380px]:text-[clamp(2.7rem,13vw,3rem)]">
              YOUR NEXT
              <br />
              INTERVIEW
              <br />
              <em className={commonClasses.italic}>STARTS HERE.</em>
            </h1>
            <div className="flex max-w-[1180px] items-end justify-between gap-7 max-[640px]:items-start max-[640px]:flex-col max-[640px]:gap-[22px]">
              <p className="m-0 max-w-[390px] text-base leading-[1.7] text-slate-700 max-[640px]:max-w-[310px] max-[640px]:text-[0.9rem]">
                Practice role-specific technical, behavioral, and HR interviews,
                find your words, and meet your next opportunity with confidence.
              </p>
              <a
                className="group inline-flex min-h-12 items-center justify-center gap-[22px] rounded-full border border-slate-900/10 bg-white px-[23px] text-[0.83rem] font-bold text-[#18171f] shadow-md transition hover:-translate-y-0.5 hover:bg-violet-100 active:translate-y-0 active:shadow-sm focus-visible:bg-violet-100 max-[640px]:min-h-[45px] max-[640px]:gap-[15px] max-[640px]:px-[17px] max-[640px]:text-[0.76rem] !bg-violet-700 !text-white hover:!bg-violet-800 focus-visible:!bg-violet-800 group"
                href="#experience"
              >
                Explore the experience{" "}
                <span className={commonClasses.linkArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
          <span className="absolute right-[2.8%] top-1/2 z-[2] text-[0.58rem] tracking-[0.19em] text-slate-600 [writing-mode:vertical-rl] max-[640px]:right-3 max-[640px]:top-[37%] max-[640px]:text-[0.48rem]">
            ROLE-BASED · TEXT-FIRST · AI-POWERED
          </span>
          <a
            className="group absolute bottom-[34px] right-[5%] z-[2] flex min-h-11 items-center gap-3 text-[0.57rem] font-bold tracking-[0.17em] text-slate-600 transition-colors hover:text-violet-700 max-[640px]:bottom-[29px] max-[640px]:left-[22px] max-[640px]:right-auto max-[640px]:text-[0.51rem]"
            href="#experience"
            aria-label="Scroll to experience"
          >
            <span className="h-px w-[29px] bg-violet-600 transition-[width] group-hover:w-[38px]" />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="pb-[142px] pt-[134px] max-[640px]:py-[85px] px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]" id="experience">
          <div className={commonClasses.sectionHeading}>
            <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowDark}`}>
              <span className={commonClasses.eyebrowDot} /> THE EXPERIENCE{" "}
              <span
                className={`${commonClasses.eyebrowDot} ${commonClasses.eyebrowDotLast}`}
              />
            </p>
            <h2 className={commonClasses.sectionTitle}>
              Prepare for your next
              <br />
              <em className={commonClasses.italic}>interview.</em>
            </h2>
            <p className={commonClasses.sectionLead}>
              InterviewAI is designed to help you prepare for technical,
              behavioral, and HR interviews with questions shaped around your
              target role and experience.
            </p>
          </div>
          <article className="mx-auto mt-[74px] grid min-h-[500px] max-w-[1320px] grid-cols-[1.12fr_0.88fr] overflow-hidden rounded-[20px] border border-violet-100 bg-violet-50 shadow-sm max-[900px]:grid-cols-1 max-[640px]:mt-11 max-[640px]:rounded-[14px]">
            <div
              className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ddd6fe_0%,transparent_48%),linear-gradient(145deg,#ede9fe,#f8fafc_75%)] text-[#18171f] before:absolute before:inset-0 before:bg-[linear-gradient(#8b5cf61a_1px,transparent_1px),linear-gradient(90deg,#8b5cf61a_1px,transparent_1px)] before:bg-[size:48px_48px] before:opacity-60 max-[900px]:min-h-[clamp(320px,48vw,420px)] max-[640px]:min-h-[370px]"
              aria-label="Illustration of a practice question"
            >
              <div className="absolute left-[30px] right-[30px] top-[27px] z-[2] flex justify-between text-[0.55rem] font-bold tracking-[0.12em] text-slate-600 max-[640px]:left-5 max-[640px]:right-5 max-[640px]:top-[21px] max-[640px]:text-[0.47rem]">
                <span>INTERVIEWAI / MOCK INTERVIEW</span>
                <span>SESSION 01 · QUESTION 01</span>
              </div>
              <div className="absolute h-[55%] w-[76%] rotate-[-22deg] rounded-[50%] border border-violet-400/50" />
              <div className="absolute h-[68%] w-[91%] rotate-[28deg] rounded-[50%] border border-sky-400/40" />
              <div className="relative z-[1] flex size-[218px] flex-col items-center justify-center rounded-full border border-violet-300 bg-[radial-gradient(circle_at_34%_26%,#c4b5fd,#a78bfa_58%,#7c3aed)] text-center shadow-[inset_-18px_-18px_40px_#4c1d9580,0_0_55px_#a78bfa55] max-[640px]:size-[175px]">
                <span className="text-[0.52rem] font-bold tracking-[0.13em] text-white">FRONTEND DEVELOPER</span>
                <strong className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[-0.07em] text-white max-[640px]:text-[1.7rem]">
                  Think it
                  <br />
                  through.
                </strong>
                <span className="mt-3 size-[5px] rounded-full bg-amber-200 shadow-[0_0_15px_#fff]" />
              </div>
              <div className="absolute bottom-[10%] right-[8%] z-[3] w-[min(260px,54%)] rotate-[-4deg] rounded-[10px] border border-white/80 bg-white/90 px-5 py-[18px] text-[#18171f] shadow-xl backdrop-blur-md max-[640px]:bottom-[8%] max-[640px]:right-[5%] max-[640px]:px-[15px] max-[640px]:py-[14px]">
                <span className="text-[0.5rem] font-bold tracking-[0.1em] text-violet-700">
                  TECHNICAL · JAVASCRIPT
                </span>
                <p className="mt-2.5 font-display text-[0.9rem] font-bold tracking-[-0.035em] max-[640px]:text-[0.78rem]">
                  How would you explain a closure?
                </p>
                <span className="absolute bottom-[13px] right-[15px] text-violet-700" aria-hidden="true">
                  ↗
                </span>
              </div>
              <span className="absolute bottom-[30px] left-[30px] text-[0.56rem] font-bold leading-[1.7] tracking-[0.12em] text-slate-700 max-[640px]:bottom-5 max-[640px]:left-[19px] max-[640px]:text-[0.48rem]">
                YOUR SPACE
                <br />
                TO PRACTICE
              </span>
            </div>
            <div className="self-center p-[clamp(40px,6vw,86px)] max-[900px]:p-10 max-[640px]:px-[25px] max-[640px]:pb-10 max-[640px]:pt-[35px]">
              <p className={`${commonClasses.eyebrow} justify-start text-[0.59rem]`}>
                <span className={commonClasses.eyebrowDot} /> YOUR NEXT MOCK INTERVIEW
              </p>
              <h3 className="my-6 font-display text-[clamp(2.6rem,4vw,4.3rem)] font-extrabold leading-none tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-4 max-[640px]:text-[2.7rem]">
                Practice for
                <br />
                <em className={commonClasses.italic}>what&apos;s next.</em>
              </h3>
              <p className="text-[0.98rem] leading-[1.8] text-slate-600 max-[640px]:text-[0.91rem]">
                Choose an interview type, work through relevant questions, and
                get a clearer picture of how you can improve. The first
                milestone focuses on text-based sessions before voice and resume
                features.
              </p>
              <a className="group mt-[18px] inline-flex items-center gap-2.5 border-b border-[#18171f] pb-[7px] text-[0.86rem] font-bold transition-colors hover:border-violet-700 hover:text-violet-700 focus-visible:border-violet-700 focus-visible:text-violet-700 group" href="/process">
                See how it works{" "}
                <span className={commonClasses.linkArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </article>
        </section>

        <section className="relative overflow-hidden bg-[#f3efff] text-[#18171f] after:absolute after:-right-[24%] after:-top-1/2 after:h-[190%] after:w-[78%] after:rotate-[-23deg] after:rounded-[50%] after:border after:border-violet-300/60 after:content-['']">
          <div className="px-[5%] max-[900px]:px-6 max-[640px]:px-[22px] relative z-[1] mx-auto grid max-w-[1500px] grid-cols-[0.82fr_1.18fr] gap-[10%] py-[122px] max-[640px]:grid-cols-1 max-[640px]:gap-[34px] max-[640px]:py-[82px]">
            <div className="self-center">
              <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowLight}`}>
                <span className={commonClasses.eyebrowDot} /> A BETTER WAY TO PREPARE
              </p>
              <h2 className="my-[25px] font-display text-[clamp(3.2rem,5vw,5.2rem)] font-extrabold leading-[0.99] tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-[17px] max-[640px]:text-[clamp(2.7rem,11vw,4.2rem)] max-[380px]:text-[clamp(2rem,9vw,2.45rem)]">
                Find your
                <br />
                <em className={commonClasses.italic}>own rhythm.</em>
              </h2>
              <p className="max-w-[380px] text-[0.98rem] leading-[1.8] text-slate-700 max-[640px]:text-[0.9rem]">
                Configure a mock session for the role you want and turn each
                answer into a useful next step.
              </p>
            </div>
            <div className="border-t border-violet-200">
              {benefits.map((benefit) => (
                <article className="grid grid-cols-[42px_1fr_30px] items-start gap-5 border-b border-violet-200 py-7 pb-[30px] max-[640px]:grid-cols-[29px_1fr_20px] max-[640px]:gap-[13px] max-[640px]:py-[23px]" key={benefit.number}>
                  <span className="pt-1 text-[0.68rem] font-bold text-violet-700">{benefit.number}</span>
                  <div>
                    <h3 className="mb-2 font-display text-[1.35rem] tracking-[-0.045em] max-[640px]:text-[1.16rem]">{benefit.title}</h3>
                    <p className="m-0 max-w-[480px] text-[0.87rem] leading-[1.7] text-slate-700 max-[640px]:text-[0.81rem]">
                      {benefit.description}
                    </p>
                  </div>
                  <span className="pt-px text-right text-xl text-violet-700" aria-hidden="true">
                    ✳
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-[132px] pb-[125px] max-[640px]:py-[85px] px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]" id="process">
          <div className={commonClasses.sectionHeading}>
            <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowDark}`}>
              <span className={commonClasses.eyebrowDot} /> THE PROCESS{" "}
              <span
                className={`${commonClasses.eyebrowDot} ${commonClasses.eyebrowDotLast}`}
              />
            </p>
            <h2 className={commonClasses.sectionTitle}>
              A little practice.
              <br />
              <em className={commonClasses.italic}>A lot of possibility.</em>
            </h2>
            <p className={commonClasses.sectionLead}>
              From interview setup to feedback, each stage is designed to help
              you practice with intention.
            </p>
          </div>
          <div className="relative mx-auto mt-[95px] grid max-w-[1280px] grid-cols-5 gap-7 max-[900px]:mt-[78px] max-[900px]:grid-cols-2 max-[900px]:gap-x-[22px] max-[900px]:gap-y-[42px] max-[640px]:mt-[60px] max-[640px]:grid-cols-1 max-[640px]:gap-0 max-[640px]:pl-[10px]">
            <div className="absolute left-[9%] right-[9%] top-[11px] h-px bg-violet-200 max-[900px]:hidden max-[640px]:bottom-7 max-[640px]:left-[15px] max-[640px]:right-auto max-[640px]:top-[6px] max-[640px]:block max-[640px]:h-auto max-[640px]:w-px" aria-hidden="true" />
            {steps.map(([number, title, description], index) => (
              <article className={`relative pt-[42px] max-[900px]:border-t max-[900px]:border-violet-200 max-[900px]:pt-7 max-[640px]:min-h-[112px] max-[640px]:border-0 max-[640px]:pb-[22px] max-[640px]:pl-[42px] max-[640px]:pt-0 ${index === steps.length - 1 ? "max-[900px]:col-span-2 max-[900px]:mx-auto max-[900px]:w-1/2 max-[640px]:col-span-1 max-[640px]:w-full" : ""}`} key={number}>
                <span className="absolute -top-[23px] left-0 text-[0.78rem] font-bold text-violet-700 max-[640px]:top-px">{number}</span>
                <span className="absolute left-0 top-[5px] size-[13px] rounded-full border-[3px] border-slate-50 bg-violet-600 shadow-[0_0_0_1px_#7c3aed] max-[640px]:top-0" aria-hidden="true" />
                <h3 className="mb-[11px] font-display text-[1.18rem] tracking-[-0.04em] max-[900px]:text-[1.04rem] max-[640px]:mb-1.5 max-[640px]:text-[1.1rem]">{title}</h3>
                <p className="m-0 max-w-[200px] text-[0.83rem] leading-[1.7] text-slate-600 max-[640px]:max-w-[300px] max-[640px]:text-[0.87rem]">{description}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-[70px] flex max-w-[1280px] items-center gap-4 text-[0.57rem] font-bold tracking-[0.14em] text-slate-600 max-[640px]:mt-[21px] max-[640px]:text-[0.49rem]">
            <span>START WHERE YOU ARE</span>
            <span className="h-px w-[52px] bg-violet-500" aria-hidden="true" />
            <span>GROW AS YOU GO</span>
          </div>
        </section>

        <section className="py-[130px] pb-[134px] max-[640px]:py-[85px] px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]" id="topics">
          <div className={commonClasses.sectionHeading}>
            <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowDark}`}>
              <span className={commonClasses.eyebrowDot} /> FIND YOUR FOCUS{" "}
              <span
                className={`${commonClasses.eyebrowDot} ${commonClasses.eyebrowDotLast}`}
              />
            </p>
            <h2 className={commonClasses.sectionTitle}>
              Ready for the
              <br />
              <em className={commonClasses.italic}>real questions.</em>
            </h2>
            <p className={commonClasses.sectionLead}>
              Start with the role you want, then focus on the skills and
              question types you want to practice.
            </p>
          </div>
          <div className="mx-auto mt-[70px] grid max-w-[1320px] grid-cols-3 gap-[17px] max-[900px]:grid-cols-2 max-[640px]:mt-[43px] max-[640px]:grid-cols-1 max-[640px]:gap-[11px]">
            {topics.map((topic, index) => (
              <article
                className={`${commonClasses.topicCard} ${commonClasses.topicCardColors[topic.color]}`}
                key={topic.title}
              >
                <div className="flex justify-between gap-2 text-[0.55rem] font-bold tracking-[0.12em] text-slate-700">
                  <span>{topic.type}</span>
                  <span>0{index + 1} / 06</span>
                </div>
                <span
                  className={`${commonClasses.topicSymbol} ${commonClasses.topicSymbolColors[topic.color]}`}
                  aria-hidden="true"
                >
                  {topic.symbol}
                </span>
                <div className="relative z-[1]">
                  <h3 className="mb-[7px] font-display text-[1.43rem] tracking-[-0.055em] max-[640px]:text-[1.3rem]">{topic.title}</h3>
                  <p className="m-0 max-w-[290px] text-pretty text-[0.84rem] leading-[1.55] text-slate-700 max-[640px]:max-w-[calc(100%-25px)] max-[640px]:text-[0.8rem]">{topic.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-[27px] text-center text-[0.58rem] font-bold tracking-[0.15em] text-slate-600 max-[640px]:mx-auto max-[640px]:mt-[23px] max-[640px]:max-w-[280px] max-[640px]:text-[0.5rem] max-[640px]:leading-[1.7]">
            ONE QUESTION AT A TIME. ONE STEP CLOSER TO WHAT&apos;S NEXT.
          </p>
        </section>

        <section className="bg-violet-50 py-[127px] pb-[140px] max-[640px]:py-[85px] px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]" id="community">
          <div className={commonClasses.sectionHeading}>
            <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowDark}`}>
              <span className={commonClasses.eyebrowDot} /> EVERY CAREER CHAPTER
            </p>
            <h2 className={commonClasses.sectionTitle}>
              Made for wherever
              <br />
              <em className={commonClasses.italic}>you&apos;re headed.</em>
            </h2>
            <p className={commonClasses.sectionLead}>
              There&apos;s no single way to get interview-ready. Find a starting
              point that makes sense for you.
            </p>
          </div>
          <div className="mx-auto mt-[68px] grid max-w-[1320px] grid-cols-3 gap-[17px] max-[900px]:gap-3 max-[760px]:grid-cols-2 max-[640px]:mt-[42px] max-[640px]:grid-cols-1">
            {audiences.map((audience) => (
              <article className="group relative flex min-h-[390px] flex-col overflow-hidden rounded-[14px] border border-violet-100 bg-white p-[26px] shadow-sm transition hover:-translate-y-[3px] hover:border-violet-300 hover:shadow-lg focus-within:border-violet-300 focus-within:shadow-lg max-[900px]:p-5 max-[640px]:min-h-[355px] max-[640px]:p-[23px]" key={audience.number}>
                <div className="flex justify-between text-[0.56rem] font-bold tracking-[0.13em] text-slate-600">
                  <span>{audience.tag}</span>
                  <span>{audience.number}</span>
                </div>
                <div className="relative my-9 grid size-[116px] shrink-0 place-items-center self-center rounded-full border border-violet-200 bg-[radial-gradient(circle_at_35%_30%,#c4b5fd,#8b5cf6_65%,#6d28d9)] text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 before:absolute before:h-[43px] before:w-[142px] before:rotate-[36deg] before:rounded-[50%] before:border before:border-violet-400 after:absolute after:h-[43px] after:w-[142px] after:-rotate-[36deg] after:rounded-[50%] after:border after:border-violet-300 max-[640px]:my-[30px] max-[640px]:mb-6" aria-hidden="true">
                  <span className="z-[1] font-display text-[1.4rem] font-extrabold tracking-[-0.08em]">
                    {audience.number}
                  </span>
                  <i className="absolute right-6 top-[23px] z-[1] size-[5px] rounded-full bg-amber-200 shadow-[0_0_12px_#fff]" />
                </div>
                <h3 className="mb-2 mt-auto font-display text-[1.55rem] tracking-[-0.055em]">{audience.title}</h3>
                <p className="mb-5 mt-0 max-w-[350px] text-[0.86rem] leading-[1.65] text-slate-600">
                  {audience.description}
                </p>
                <a
                  className="group flex items-center justify-between border-t border-violet-100 pt-[15px] text-[0.77rem] font-bold transition hover:border-violet-300 hover:text-violet-700 focus-visible:border-violet-300 focus-visible:text-violet-700 max-[640px]:min-h-11 group"
                  href="/capabilities"
                  aria-label={`Explore topics for ${audience.title}`}
                >
                  Explore topics{" "}
                  <span className={commonClasses.linkArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_48%_112%,#fbcfe8_0%,transparent_52%),#fff7ed] text-[#18171f]" id="contact">
          <div className="pointer-events-none absolute -right-[5%] -top-[38%] h-[164%] w-[59%] max-[640px]:-right-[46%] max-[640px]:-top-[10%] max-[640px]:h-[92%] max-[640px]:w-[122%]" aria-hidden="true">
            <span className="absolute inset-[6%] rotate-[-25deg] rounded-[50%] border border-violet-500/30" />
            <span className="absolute inset-[14%] rotate-[21deg] rounded-[50%] border border-violet-500/25" />
            <span className="absolute inset-[23%] rotate-[-12deg] rounded-[50%] border border-violet-500/20" />
          </div>
          <div className="relative z-[1] mx-auto grid max-w-[1500px] grid-cols-[1fr_0.78fr] items-center gap-[9%] py-[130px] max-[900px]:grid-cols-[1fr_0.85fr] max-[900px]:gap-[5%] max-[640px]:grid-cols-1 max-[640px]:gap-[38px] max-[640px]:py-[85px] px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]">
            <div>
              <p className={`${commonClasses.eyebrow} ${commonClasses.eyebrowLight}`}>
                <span className={commonClasses.eyebrowDot} /> YOUR NEXT STEP
              </p>
              <h2 className="my-[23px] font-display text-[clamp(3.5rem,6.2vw,6.3rem)] font-extrabold leading-[0.89] tracking-[-0.083em] max-[640px]:my-5 max-[640px]:text-[clamp(3rem,12vw,4.4rem)]">
                Ready to feel
                <br />
                <em className={commonClasses.italic}>more prepared?</em>
              </h2>
              <p className="m-0 max-w-[510px] text-[0.98rem] leading-[1.8] text-slate-700 max-[640px]:text-[0.9rem]">
                Choose a target role and interview type, then work through
                questions one at a time. Your first practice session starts with
                text-based interviews.
              </p>
            </div>
            <div className="relative min-h-[365px] overflow-hidden rounded-[15px] bg-[radial-gradient(ellipse_at_72%_12%,#c4b5fd_0%,transparent_45%),linear-gradient(145deg,#faf5ff,#ede9fe)] p-[30px] text-[#18171f] after:absolute after:-bottom-[150px] after:-right-[65px] after:size-[330px] after:rounded-full after:border after:border-violet-700/25 after:shadow-[0_0_0_24px_#453c610d,0_0_0_48px_#453c610a] after:content-[''] max-[640px]:min-h-[330px] max-[640px]:p-6">
              <span className="relative z-[1] text-[0.54rem] font-bold tracking-[0.13em] text-slate-700">
                YOUR NEXT MOCK INTERVIEW STARTS HERE
              </span>
              <div className="relative z-[1] my-[43px] mb-[21px] flex size-[72px] items-center justify-center rounded-full bg-violet-700 font-display text-[1.3rem] font-extrabold tracking-[-0.09em] text-white max-[640px]:my-8 max-[640px]:mb-[18px]" aria-hidden="true">
                AI<span className="absolute -right-2 -top-px text-[1.4rem] text-amber-300">✳</span>
              </div>
              <h3 className="relative z-[1] mb-[22px] max-w-[310px] font-display text-[1.7rem] leading-[1.1] tracking-[-0.055em] max-[640px]:max-w-[270px] max-[640px]:text-[1.55rem]">
                Build confidence one interview at a time.
              </h3>
              <a
                className="group inline-flex min-h-12 items-center justify-center gap-[22px] rounded-full border border-slate-900/10 bg-white px-[23px] text-[0.83rem] font-bold text-[#18171f] shadow-md transition hover:-translate-y-0.5 hover:bg-violet-100 active:translate-y-0 active:shadow-sm focus-visible:bg-violet-100 max-[640px]:min-h-[45px] max-[640px]:gap-[15px] max-[640px]:px-[17px] max-[640px]:text-[0.76rem] relative z-[1] min-h-11 rounded-full !bg-[#18171f] px-[17px] text-[0.75rem] !text-white hover:!bg-violet-800 group"
                href="/capabilities"
              >
                Explore interview topics{" "}
                <span className={commonClasses.linkArrow} aria-hidden="true">
                  ↗
                </span>
              </a>
              <span className="absolute bottom-[27px] right-[30px] z-[1] text-[0.54rem] font-bold tracking-[0.13em] text-slate-700 max-[640px]:bottom-[23px] max-[640px]:right-[22px] max-[640px]:text-[0.47rem]">
                NO PERFECT ANSWERS REQUIRED
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#f3efff] px-[5%] pb-6 pt-[62px] text-[#18171f] max-[640px]:px-[22px] max-[640px]:pb-5 max-[640px]:pt-[43px]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-[1.2fr_0.65fr_0.65fr] gap-[8%] pb-[54px] max-[640px]:grid-cols-2 max-[640px]:gap-x-[22px] max-[640px]:gap-y-[35px] max-[640px]:pb-[35px]">
          <div className="max-[640px]:col-span-full">
            <a
              className={commonClasses.brand}
              href="#home"
              aria-label="InterviewAI home"
            >
              interview<span className={commonClasses.brandAccent}>AI</span>
              <i className={commonClasses.brandDot}>.</i>
            </a>
            <p className="my-[17px] max-w-[340px] text-[0.88rem] leading-[1.7] text-slate-700 max-[640px]:max-w-[280px] max-[640px]:text-[0.81rem]">
              AI-powered mock interviews to help you prepare for the roles you
              want.
            </p>
            <span className="text-[0.56rem] font-bold tracking-[0.14em] text-violet-700">PRACTICE WITH PURPOSE.</span>
          </div>
          <div className="flex flex-col items-start gap-[13px] max-[640px]:gap-[11px]">
            <span className="mb-1 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600">EXPLORE</span>
            {navigation.slice(0, 4).map(([label, href]) => (
              <a className="text-[0.82rem] text-slate-700 transition hover:text-violet-700 hover:underline hover:underline-offset-4 focus-visible:text-violet-700 focus-visible:underline focus-visible:underline-offset-4 active:text-violet-800 max-[640px]:inline-flex max-[640px]:min-h-11 max-[640px]:items-center max-[640px]:text-[0.77rem]" href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <a className="flex items-start justify-end gap-3 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600 transition hover:text-violet-700 max-[640px]:min-h-11 max-[640px]:items-center max-[640px]:self-end max-[640px]:text-[0.49rem] group" href="#home">
            BACK TO TOP{" "}
            <span className="text-[0.9rem] text-violet-700 transition-transform group-hover:-translate-y-0.5" aria-hidden="true">
              ↑
            </span>
          </a>
        </div>
        <div className="mx-auto flex max-w-[1500px] justify-between gap-[18px] border-t border-violet-200 pt-[21px] text-[0.55rem] font-bold tracking-[0.12em] text-slate-600 max-[640px]:flex-col max-[640px]:gap-[9px] max-[640px]:pt-[17px] max-[640px]:text-[0.48rem]">
          <span>© {new Date().getFullYear()} INTERVIEWAI</span>
          <span>THOUGHTFUL PRACTICE FOR WHAT&apos;S NEXT</span>
        </div>
      </footer>
    </>
  );
}

export default App;
