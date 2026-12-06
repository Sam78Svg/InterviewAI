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
  ["03", "Answer in your own words", "Take each question at a time and explain your thinking."],
  ["04", "Review AI feedback", "See useful notes on your answer and areas to improve."],
  ["05", "Track your progress", "Return to past sessions and build on what you learned."],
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
    description:
      "Build a steady foundation before your first big interview.",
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

const ui = {
  "skip-link":
    "fixed left-3 top-3 z-[100] -translate-y-[calc(100%+16px)] rounded-lg border border-violet-700 bg-white px-3.5 py-2.5 text-sm font-bold text-[#18171f] shadow-lg transition-transform focus:translate-y-0",
  "site-header":
    "fixed inset-x-0 top-0 z-20 grid h-[88px] grid-cols-[1fr_auto_1fr] items-center gap-7 border-b border-violet-100/80 bg-white/90 px-[5%] text-[#18171f] shadow-sm backdrop-blur-xl max-[900px]:flex max-[900px]:h-[76px] max-[900px]:justify-between max-[900px]:px-6 max-[640px]:h-[70px] max-[640px]:px-[14px]",
  brand:
    "whitespace-nowrap font-display text-2xl font-extrabold tracking-[-0.09em] max-[640px]:text-[1.34rem] max-[380px]:text-[1.2rem]",
  "brand-ai": "tracking-[-0.07em]",
  "brand-dot": "text-violet-600 not-italic",
  "header-actions": "flex items-center justify-self-end gap-3 max-[380px]:gap-[7px]",
  "header-cta":
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-violet-700 bg-violet-700 px-[22px] text-[0.83rem] font-bold text-white transition hover:-translate-y-0.5 hover:border-violet-800 hover:bg-violet-800 hover:shadow-lg active:translate-y-0 active:shadow-sm focus-visible:bg-violet-800 max-[640px]:min-h-11 max-[640px]:gap-2 max-[640px]:px-[13px] max-[640px]:text-[0.69rem] max-[380px]:min-h-[42px] max-[380px]:gap-[7px] max-[380px]:px-[10px]",
  "header-arrow": "transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
  "menu-button":
    "hidden size-[50px] flex-col items-center justify-center gap-1.5 rounded-full border border-violet-200 bg-white text-[#18171f] transition hover:bg-violet-50 max-[900px]:flex max-[640px]:size-11 max-[380px]:size-11",
  "menu-button-open": "bg-violet-100",
  "menu-line": "h-px w-[18px] bg-current transition-transform",
  "menu-line-first-open": "translate-y-[3.5px] rotate-45",
  "menu-line-last-open": "-translate-y-[3.5px] -rotate-45",
  "site-nav":
    "flex items-center justify-self-center gap-[clamp(18px,2.7vw,46px)] max-[900px]:absolute max-[900px]:right-6 max-[900px]:top-[calc(100%+8px)] max-[900px]:z-30 max-[900px]:w-[min(440px,calc(100vw-48px))] max-[900px]:max-h-[calc(100svh-100px)] max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-0 max-[900px]:overflow-y-auto max-[900px]:overscroll-contain max-[900px]:rounded-2xl max-[900px]:border max-[900px]:border-white/80 max-[900px]:bg-white/95 max-[900px]:p-6 max-[900px]:text-[#18171f] max-[900px]:shadow-2xl max-[900px]:backdrop-blur-xl max-[640px]:right-[13px] max-[640px]:w-[calc(100vw-26px)] max-[640px]:p-[23px]",
  "nav-open": "max-[900px]:!flex",
  "nav-closed": "max-[900px]:hidden",
  "nav-heading":
    "hidden max-[900px]:mb-[18px] max-[900px]:flex max-[900px]:justify-between max-[900px]:gap-4 max-[900px]:text-[0.55rem] max-[900px]:font-bold max-[900px]:tracking-[0.13em] max-[900px]:text-slate-500 max-[640px]:text-[0.48rem]",
  "nav-link":
    "inline-flex items-center py-2.5 text-[0.91rem] font-semibold text-slate-700 transition hover:text-violet-700 focus-visible:text-violet-700 min-[901px]:hover:underline min-[901px]:hover:decoration-violet-300 min-[901px]:hover:underline-offset-[7px] max-[900px]:grid max-[900px]:grid-cols-[35px_1fr_20px] max-[900px]:border-t max-[900px]:border-violet-100 max-[900px]:py-[15px] max-[900px]:font-display max-[900px]:text-[1.1rem] max-[900px]:text-[#18171f] max-[900px]:hover:rounded-lg max-[900px]:hover:bg-violet-50 max-[640px]:py-[14px] max-[640px]:text-base",
  "nav-index":
    "hidden max-[900px]:block max-[900px]:font-sans max-[900px]:text-[0.64rem] max-[900px]:text-violet-700",
  "nav-arrow":
    "hidden text-right text-base text-violet-700 transition-transform max-[900px]:block group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
  "nav-start":
    "hidden max-[900px]:mt-[18px] max-[900px]:flex max-[900px]:items-center max-[900px]:justify-between max-[900px]:rounded-full max-[900px]:bg-violet-700 max-[900px]:px-[18px] max-[900px]:py-[15px] max-[900px]:text-[0.82rem] max-[900px]:font-bold max-[900px]:text-white",
  "hero":
    "relative flex h-[min(100svh,1040px)] min-h-[760px] items-end overflow-hidden bg-[#fff9f1] text-[#18171f] max-[900px]:min-h-[740px] max-[640px]:h-svh max-[640px]:min-h-[720px] max-[640px]:max-h-[900px]",
  "hero-art":
    "absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_76%_34%,#ddd6fe_0%,#e0f2fe_32%,transparent_62%),radial-gradient(ellipse_at_38%_100%,#ffedd5_0%,transparent_45%),#fff]",
  "hero-grid":
    "absolute -bottom-[45%] -right-[8%] h-[90%] w-[74%] rotate-[-13deg] bg-[linear-gradient(#8b5cf61a_1px,transparent_1px),linear-gradient(90deg,#8b5cf61a_1px,transparent_1px)] bg-[size:76px_76px] [mask-image:linear-gradient(transparent,#000_32%,transparent_87%)]",
  "hero-orb":
    "absolute right-[10%] top-[13%] aspect-square w-[min(46vw,630px)] rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff_0%,#fef3c7_12%,#f9a8d4_34%,#a78bfa_67%,#7dd3fc_100%)] opacity-80 shadow-[0_0_80px_#a78bfa55] max-[900px]:right-[-7%] max-[900px]:top-[17%] max-[900px]:w-[68vw] max-[640px]:right-[-43%] max-[640px]:top-[16%] max-[640px]:w-[113vw]",
  "hero-ring":
    "absolute right-[-21%] top-[39%] z-[1] h-[29%] w-[116%] rotate-[-20deg] rounded-[50%] border border-violet-500/30 max-[640px]:right-[-65%] max-[640px]:top-[37%] max-[640px]:h-[29%] max-[640px]:w-[170%]",
  "hero-ring-two":
    "absolute right-[-24%] top-[35%] z-[1] h-[42%] w-[122%] rotate-[-20deg] rounded-[50%] border border-orange-400/25 max-[640px]:right-[-68%] max-[640px]:top-[33%] max-[640px]:h-[42%] max-[640px]:w-[176%]",
  "hero-glow":
    "absolute -bottom-[45%] right-0 h-[70%] w-[70%] bg-fuchsia-300/50 blur-[140px]",
  "hero-content":
    "relative z-[2] w-full px-[5%] pb-[8.5%] max-[900px]:px-6 max-[640px]:px-[22px] max-[640px]:pb-28",
  eyebrow:
    "flex items-center gap-2.5 text-[0.66rem] font-bold tracking-[0.17em] max-[640px]:text-[0.57rem] max-[640px]:tracking-[0.13em]",
  "eyebrow-light": "text-slate-600",
  "eyebrow-dark": "justify-center text-slate-500",
  "eyebrow-dot": "inline-block size-[7px] shrink-0 rounded-full bg-violet-500",
  "eyebrow-dot-last": "ml-px bg-violet-700",
  "hero-title":
    "my-6 font-display text-[clamp(4.3rem,9.5vw,9.1rem)] font-extrabold leading-[0.89] tracking-[-0.083em] max-[900px]:text-[clamp(4.2rem,12vw,7.3rem)] max-[640px]:my-[23px] max-[640px]:mb-[25px] max-[640px]:text-[clamp(3.2rem,14.5vw,5.6rem)]",
  italic:
    "font-serif font-normal italic tracking-[-0.07em]",
  "hero-bottom":
    "flex max-w-[1180px] items-end justify-between gap-7 max-[640px]:items-start max-[640px]:flex-col max-[640px]:gap-[22px]",
  "hero-description":
    "m-0 max-w-[390px] text-base leading-[1.7] text-slate-700 max-[640px]:max-w-[310px] max-[640px]:text-[0.9rem]",
  "pill-button":
    "group inline-flex min-h-12 items-center justify-center gap-[22px] rounded-full border border-slate-900/10 bg-white px-[23px] text-[0.83rem] font-bold text-[#18171f] shadow-md transition hover:-translate-y-0.5 hover:bg-violet-100 active:translate-y-0 active:shadow-sm focus-visible:bg-violet-100 max-[640px]:min-h-[45px] max-[640px]:gap-[15px] max-[640px]:px-[17px] max-[640px]:text-[0.76rem]",
  "pill-light":
    "!bg-violet-700 !text-white hover:!bg-violet-800 focus-visible:!bg-violet-800",
  "link-arrow": "transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
  "hero-caption":
    "absolute right-[2.8%] top-1/2 z-[2] text-[0.58rem] tracking-[0.19em] text-slate-600 [writing-mode:vertical-rl] max-[640px]:right-3 max-[640px]:top-[37%] max-[640px]:text-[0.48rem]",
  "scroll-cue":
    "absolute bottom-[34px] right-[5%] z-[2] flex items-center gap-3 text-[0.57rem] font-bold tracking-[0.17em] text-slate-600 max-[640px]:bottom-[29px] max-[640px]:left-[22px] max-[640px]:right-auto max-[640px]:text-[0.51rem]",
  "scroll-line": "h-px w-[29px] bg-violet-600",
  "section-shell": "px-[5%] max-[900px]:px-6 max-[640px]:px-[22px]",
  experience: "pb-[142px] pt-[134px] max-[640px]:py-[85px]",
  "section-heading": "text-center",
  "section-title":
    "my-[23px] font-display text-[clamp(3.1rem,6vw,6.1rem)] font-extrabold leading-[0.99] tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-[17px] max-[640px]:text-[clamp(2.7rem,11vw,4.2rem)] max-[380px]:text-[clamp(2rem,9vw,2.45rem)]",
  "section-lead":
    "mx-auto max-w-[650px] text-pretty text-[1.05rem] leading-[1.75] text-slate-600 max-[640px]:text-[0.91rem] max-[640px]:leading-[1.7]",
  "feature-card":
    "mx-auto mt-[74px] grid min-h-[500px] max-w-[1320px] grid-cols-[1.12fr_0.88fr] overflow-hidden rounded-[20px] bg-violet-50 max-[900px]:grid-cols-1 max-[640px]:mt-11 max-[640px]:rounded-[14px]",
  "practice-visual":
    "relative flex min-h-[500px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#ddd6fe_0%,transparent_48%),linear-gradient(145deg,#ede9fe,#f8fafc_75%)] text-[#18171f] before:absolute before:inset-0 before:bg-[linear-gradient(#8b5cf61a_1px,transparent_1px),linear-gradient(90deg,#8b5cf61a_1px,transparent_1px)] before:bg-[size:48px_48px] before:opacity-60 max-[900px]:min-h-[clamp(320px,48vw,420px)] max-[640px]:min-h-[370px]",
  "visual-topline":
    "absolute left-[30px] right-[30px] top-[27px] z-[2] flex justify-between text-[0.55rem] font-bold tracking-[0.12em] text-slate-600 max-[640px]:left-5 max-[640px]:right-5 max-[640px]:top-[21px] max-[640px]:text-[0.47rem]",
  "visual-orbit":
    "absolute h-[55%] w-[76%] rotate-[-22deg] rounded-[50%] border border-violet-400/50",
  "visual-orbit-b":
    "absolute h-[68%] w-[91%] rotate-[28deg] rounded-[50%] border border-sky-400/40",
  "visual-core":
    "relative z-[1] flex size-[218px] flex-col items-center justify-center rounded-full border border-violet-300 bg-[radial-gradient(circle_at_34%_26%,#c4b5fd,#a78bfa_58%,#7c3aed)] text-center shadow-[inset_-18px_-18px_40px_#4c1d9580,0_0_55px_#a78bfa55] max-[640px]:size-[175px]",
  "visual-label": "text-[0.52rem] font-bold tracking-[0.13em] text-white",
  "visual-title":
    "mt-3 font-display text-[2rem] leading-[0.95] tracking-[-0.07em] text-white max-[640px]:text-[1.7rem]",
  "core-dot": "mt-3 size-[5px] rounded-full bg-amber-200 shadow-[0_0_15px_#fff]",
  "question-card":
    "absolute bottom-[10%] right-[8%] z-[3] w-[min(260px,54%)] rotate-[-4deg] rounded-[10px] border border-white/80 bg-white/90 px-5 py-[18px] text-[#18171f] shadow-xl backdrop-blur-md max-[640px]:bottom-[8%] max-[640px]:right-[5%] max-[640px]:px-[15px] max-[640px]:py-[14px]",
  "question-type": "text-[0.5rem] font-bold tracking-[0.1em] text-violet-700",
  "question-text":
    "mt-2.5 font-display text-[0.9rem] font-bold tracking-[-0.035em] max-[640px]:text-[0.78rem]",
  "question-arrow": "absolute bottom-[13px] right-[15px] text-violet-700",
  "visual-stamp":
    "absolute bottom-[30px] left-[30px] text-[0.56rem] font-bold leading-[1.7] tracking-[0.12em] text-slate-700 max-[640px]:bottom-5 max-[640px]:left-[19px] max-[640px]:text-[0.48rem]",
  "feature-copy":
    "self-center p-[clamp(40px,6vw,86px)] max-[900px]:p-10 max-[640px]:px-[25px] max-[640px]:pb-10 max-[640px]:pt-[35px]",
  "feature-eyebrow": "justify-start text-[0.59rem]",
  "feature-title":
    "my-6 font-display text-[clamp(2.6rem,4vw,4.3rem)] font-extrabold leading-none tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-4 max-[640px]:text-[2.7rem]",
  "feature-description":
    "text-[0.98rem] leading-[1.8] text-slate-600 max-[640px]:text-[0.91rem]",
  "text-link":
    "group mt-[18px] inline-flex items-center gap-2.5 border-b border-[#18171f] pb-[7px] text-[0.86rem] font-bold",
  "benefits-section":
    "relative overflow-hidden bg-[#f3efff] text-[#18171f] after:absolute after:-right-[24%] after:-top-1/2 after:h-[190%] after:w-[78%] after:rotate-[-23deg] after:rounded-[50%] after:border after:border-violet-300/60 after:content-['']",
  "benefits-layout":
    "relative z-[1] mx-auto grid max-w-[1500px] grid-cols-[0.82fr_1.18fr] gap-[10%] py-[122px] max-[640px]:grid-cols-1 max-[640px]:gap-[34px] max-[640px]:py-[82px]",
  "benefits-intro": "self-center",
  "benefits-title":
    "my-[25px] font-display text-[clamp(3.2rem,5vw,5.2rem)] font-extrabold leading-[0.99] tracking-[-0.075em] max-[640px]:my-5 max-[640px]:mb-[17px] max-[640px]:text-[clamp(2.7rem,11vw,4.2rem)] max-[380px]:text-[clamp(2rem,9vw,2.45rem)]",
  "benefits-description":
    "max-w-[380px] text-[0.98rem] leading-[1.8] text-slate-700 max-[640px]:text-[0.9rem]",
  "benefit-list": "border-t border-violet-200",
  "benefit-row":
    "grid grid-cols-[42px_1fr_30px] items-start gap-5 border-b border-violet-200 py-7 pb-[30px] max-[640px]:grid-cols-[29px_1fr_20px] max-[640px]:gap-[13px] max-[640px]:py-[23px]",
  "benefit-number": "pt-1 text-[0.68rem] font-bold text-violet-700",
  "benefit-title":
    "mb-2 font-display text-[1.35rem] tracking-[-0.045em] max-[640px]:text-[1.16rem]",
  "benefit-description":
    "m-0 max-w-[480px] text-[0.87rem] leading-[1.7] text-slate-700 max-[640px]:text-[0.81rem]",
  "benefit-mark": "pt-px text-right text-xl text-violet-700",
  process: "bg-slate-50 py-[132px] pb-[125px] max-[640px]:py-[85px]",
  "process-track":
    "relative mx-auto mt-[95px] grid max-w-[1280px] grid-cols-5 gap-7 max-[900px]:mt-[78px] max-[900px]:grid-cols-3 max-[900px]:gap-x-[22px] max-[900px]:gap-y-[42px] max-[640px]:mt-[60px] max-[640px]:grid-cols-1 max-[640px]:gap-0 max-[640px]:pl-[10px]",
  "track-line":
    "absolute left-[9%] right-[9%] top-[11px] h-px bg-violet-200 max-[900px]:hidden max-[640px]:bottom-7 max-[640px]:left-[15px] max-[640px]:right-auto max-[640px]:top-[6px] max-[640px]:block max-[640px]:h-auto max-[640px]:w-px",
  "process-step":
    "relative pt-[42px] max-[900px]:border-t max-[900px]:border-violet-200 max-[900px]:pt-7 max-[640px]:min-h-[118px] max-[640px]:border-0 max-[640px]:pb-[22px] max-[640px]:pl-[42px] max-[640px]:pt-0",
  "process-number":
    "absolute -top-[23px] left-0 text-[0.65rem] font-bold text-violet-700 max-[640px]:top-px",
  "process-node":
    "absolute left-0 top-[5px] size-[13px] rounded-full border-[3px] border-slate-50 bg-violet-600 shadow-[0_0_0_1px_#7c3aed] max-[640px]:top-0",
  "process-title":
    "mb-[11px] font-display text-[1.18rem] tracking-[-0.04em] max-[900px]:text-[1.04rem] max-[640px]:mb-1.5 max-[640px]:text-[1.1rem]",
  "process-description":
    "m-0 max-w-[200px] text-[0.83rem] leading-[1.7] text-slate-600 max-[640px]:max-w-[300px] max-[640px]:text-[0.82rem]",
  "process-note":
    "mx-auto mt-[70px] flex max-w-[1280px] items-center gap-4 text-[0.57rem] font-bold tracking-[0.14em] text-slate-600 max-[640px]:mt-[21px] max-[640px]:text-[0.49rem]",
  "note-line": "h-px w-[52px] bg-violet-500",
  "topics-section": "py-[130px] pb-[134px] max-[640px]:py-[85px]",
  "topic-grid":
    "mx-auto mt-[70px] grid max-w-[1320px] grid-cols-3 gap-[17px] max-[900px]:grid-cols-2 max-[640px]:mt-[43px] max-[640px]:grid-cols-1 max-[640px]:gap-[11px]",
  "topic-card":
    "group relative flex min-h-[310px] flex-col overflow-hidden rounded-[14px] border border-white/80 p-[25px] pb-[26px] shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg max-[640px]:min-h-[257px] max-[640px]:p-[22px]",
  "topic-violet": "bg-violet-100",
  "topic-blue": "bg-sky-100",
  "topic-green": "bg-emerald-100",
  "topic-amber": "bg-amber-100",
  "topic-rose": "bg-rose-100",
  "topic-slate": "bg-slate-100",
  "topic-card-top":
    "flex justify-between gap-2 text-[0.55rem] font-bold tracking-[0.12em] text-slate-700",
  "topic-symbol":
    "flex flex-1 items-center justify-center font-serif text-[5rem] leading-none text-violet-700 [text-shadow:0_8px_35px_#644c9622] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 max-[640px]:text-[4.1rem]",
  "topic-symbol-blue": "text-sky-700",
  "topic-symbol-green": "text-emerald-700",
  "topic-symbol-amber": "text-amber-800",
  "topic-symbol-rose": "text-rose-700",
  "topic-symbol-slate": "text-slate-700",
  "topic-copy": "relative z-[1]",
  "topic-title":
    "mb-[7px] font-display text-[1.43rem] tracking-[-0.055em] max-[640px]:text-[1.3rem]",
  "topic-description":
    "m-0 max-w-[290px] text-[0.84rem] leading-[1.55] text-slate-700 max-[640px]:max-w-[calc(100%-25px)] max-[640px]:text-[0.8rem]",
  "topics-caption":
    "mt-[27px] text-center text-[0.58rem] font-bold tracking-[0.15em] text-slate-600 max-[640px]:mx-auto max-[640px]:mt-[23px] max-[640px]:max-w-[280px] max-[640px]:text-[0.5rem] max-[640px]:leading-[1.7]",
  community: "bg-violet-50 py-[127px] pb-[140px] max-[640px]:py-[85px]",
  "audience-grid":
    "mx-auto mt-[68px] grid max-w-[1320px] grid-cols-3 gap-[17px] max-[900px]:gap-3 max-[760px]:grid-cols-2 max-[640px]:mt-[42px] max-[640px]:grid-cols-1",
  "audience-card":
    "group relative flex min-h-[390px] flex-col overflow-hidden rounded-[14px] border border-violet-100 bg-white p-[26px] shadow-sm transition hover:-translate-y-[3px] hover:border-violet-300 hover:shadow-lg focus-within:border-violet-300 focus-within:shadow-lg max-[900px]:p-5 max-[640px]:min-h-[355px] max-[640px]:p-[23px]",
  "audience-card-top":
    "flex justify-between text-[0.56rem] font-bold tracking-[0.13em] text-slate-600",
  "audience-emblem":
    "relative my-9 grid size-[116px] shrink-0 place-items-center self-center rounded-full border border-violet-200 bg-[radial-gradient(circle_at_35%_30%,#c4b5fd,#8b5cf6_65%,#6d28d9)] text-white shadow-lg before:absolute before:h-[43px] before:w-[142px] before:rotate-[36deg] before:rounded-[50%] before:border before:border-violet-400 after:absolute after:h-[43px] after:w-[142px] after:-rotate-[36deg] after:rounded-[50%] after:border after:border-violet-300 max-[640px]:my-[30px] max-[640px]:mb-6",
  "audience-number":
    "z-[1] font-display text-[1.4rem] font-extrabold tracking-[-0.08em]",
  "audience-dot":
    "absolute right-6 top-[23px] z-[1] size-[5px] rounded-full bg-amber-200 shadow-[0_0_12px_#fff]",
  "audience-title":
    "mb-2 mt-auto font-display text-[1.55rem] tracking-[-0.055em]",
  "audience-description":
    "mb-5 mt-0 max-w-[350px] text-[0.86rem] leading-[1.65] text-slate-600",
  "audience-link":
    "group flex items-center justify-between border-t border-violet-100 pt-[15px] text-[0.77rem] font-bold transition hover:border-violet-300 hover:text-violet-700",
  "contact-section":
    "relative overflow-hidden bg-[radial-gradient(ellipse_at_48%_112%,#fbcfe8_0%,transparent_52%),#fff7ed] text-[#18171f]",
  "contact-art":
    "pointer-events-none absolute -right-[5%] -top-[38%] h-[164%] w-[59%] max-[640px]:-right-[46%] max-[640px]:-top-[10%] max-[640px]:h-[92%] max-[640px]:w-[122%]",
  "contact-ring":
    "absolute inset-[6%] rotate-[-25deg] rounded-[50%] border border-violet-500/30",
  "contact-ring-two":
    "absolute inset-[14%] rotate-[21deg] rounded-[50%] border border-violet-500/25",
  "contact-ring-three":
    "absolute inset-[23%] rotate-[-12deg] rounded-[50%] border border-violet-500/20",
  "contact-content":
    "relative z-[1] mx-auto grid max-w-[1500px] grid-cols-[1fr_0.78fr] items-center gap-[9%] py-[130px] max-[900px]:grid-cols-[1fr_0.85fr] max-[900px]:gap-[5%] max-[640px]:grid-cols-1 max-[640px]:gap-[38px] max-[640px]:py-[85px]",
  "contact-title":
    "my-[23px] font-display text-[clamp(3.5rem,6.2vw,6.3rem)] font-extrabold leading-[0.89] tracking-[-0.083em] max-[640px]:my-5 max-[640px]:text-[clamp(3rem,12vw,4.4rem)]",
  "contact-description":
    "m-0 max-w-[510px] text-[0.98rem] leading-[1.8] text-slate-700 max-[640px]:text-[0.9rem]",
  "contact-card":
    "relative min-h-[365px] overflow-hidden rounded-[15px] bg-[radial-gradient(ellipse_at_72%_12%,#c4b5fd_0%,transparent_45%),linear-gradient(145deg,#faf5ff,#ede9fe)] p-[30px] text-[#18171f] after:absolute after:-bottom-[150px] after:-right-[65px] after:size-[330px] after:rounded-full after:border after:border-violet-700/25 after:shadow-[0_0_0_24px_#453c610d,0_0_0_48px_#453c610a] after:content-[''] max-[640px]:min-h-[330px] max-[640px]:p-6",
  "contact-label":
    "relative z-[1] text-[0.54rem] font-bold tracking-[0.13em] text-slate-700",
  "contact-mark":
    "relative z-[1] my-[43px] mb-[21px] flex size-[72px] items-center justify-center rounded-full bg-violet-700 font-display text-[1.3rem] font-extrabold tracking-[-0.09em] text-white max-[640px]:my-8 max-[640px]:mb-[18px]",
  "contact-mark-icon":
    "absolute -right-2 -top-px text-[1.4rem] text-amber-300",
  "contact-card-title":
    "relative z-[1] mb-[22px] max-w-[310px] font-display text-[1.7rem] leading-[1.1] tracking-[-0.055em] max-[640px]:max-w-[270px] max-[640px]:text-[1.55rem]",
  "contact-button":
    "relative z-[1] min-h-11 rounded-full !bg-[#18171f] px-[17px] text-[0.75rem] !text-white hover:!bg-violet-800",
  "contact-foot":
    "absolute bottom-[27px] right-[30px] z-[1] text-[0.54rem] font-bold tracking-[0.13em] text-slate-700 max-[640px]:bottom-[23px] max-[640px]:right-[22px] max-[640px]:text-[0.47rem]",
  "site-footer": "bg-[#f3efff] px-[5%] pb-6 pt-[62px] text-[#18171f] max-[640px]:px-[22px] max-[640px]:pb-5 max-[640px]:pt-[43px]",
  "footer-main":
    "mx-auto grid max-w-[1500px] grid-cols-[1.2fr_0.65fr_0.65fr] gap-[8%] pb-[54px] max-[640px]:grid-cols-2 max-[640px]:gap-x-[22px] max-[640px]:gap-y-[35px] max-[640px]:pb-[35px]",
  "footer-brand-copy":
    "my-[17px] max-w-[340px] text-[0.88rem] leading-[1.7] text-slate-700 max-[640px]:max-w-[280px] max-[640px]:text-[0.81rem]",
  "footer-motto":
    "text-[0.56rem] font-bold tracking-[0.14em] text-violet-700",
  "footer-nav":
    "flex flex-col items-start gap-[13px] max-[640px]:gap-[11px]",
  "footer-nav-heading":
    "mb-1 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600",
  "footer-link":
    "text-[0.82rem] text-slate-700 transition hover:text-violet-700 max-[640px]:py-[5px] max-[640px]:text-[0.77rem]",
  "back-top":
    "flex items-start justify-end gap-3 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600 transition hover:text-violet-700 max-[640px]:self-end max-[640px]:text-[0.49rem]",
  "back-top-arrow":
    "text-[0.9rem] text-violet-700 transition-transform group-hover:-translate-y-0.5",
  "footer-bottom":
    "mx-auto flex max-w-[1500px] justify-between gap-[18px] border-t border-violet-200 pt-[21px] text-[0.55rem] font-bold tracking-[0.12em] text-slate-600 max-[640px]:flex-col max-[640px]:gap-[9px] max-[640px]:pt-[17px] max-[640px]:text-[0.48rem]",
  "footer-brand": "max-[640px]:col-span-full",
};

const topicColors = {
  violet: ["topic-violet", "topic-symbol"],
  blue: ["topic-blue", "topic-symbol-blue"],
  green: ["topic-green", "topic-symbol-green"],
  amber: ["topic-amber", "topic-symbol-amber"],
  rose: ["topic-rose", "topic-symbol-rose"],
  slate: ["topic-slate", "topic-symbol-slate"],
};

function cx(...names) {
  return names.map((name) => ui[name] ?? "").filter(Boolean).join(" ");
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
      <a className={cx("skip-link")} href="#main-content">
        Skip to main content
      </a>
      <header className={cx("site-header")} ref={headerRef}>
        <a className={cx("brand")} href="#home" onClick={closeMenu} aria-label="InterviewAI home">
          interview<span className={cx("brand-ai")}>AI</span>
          <i className={cx("brand-dot")}>.</i>
        </a>
        <nav
          className={cx("site-nav", menuOpen ? "nav-open" : "nav-closed")}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <div className={cx("nav-heading")}>
            <span>PREPARE FOR WHAT&apos;S NEXT</span>
            <span>INTERVIEWAI · AI MOCK INTERVIEWS</span>
          </div>
          {navigation.map(([label, href], index) => (
            <a className={`${cx("nav-link")} group`} href={href} onClick={closeMenu} key={href}>
              <span className={cx("nav-index")}>0{index + 1}</span>
              <span>{label}</span>
              <span className={cx("nav-arrow")} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
          <a className={cx("nav-start")} href="#topics" onClick={closeMenu}>
            Explore interview topics <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className={cx("header-actions")}>
          <a className={`${cx("header-cta")} group`} href="#topics" aria-label="Get started with interview practice">
            Get started <span className={cx("header-arrow")} aria-hidden="true">↗</span>
          </a>
          <button
            className={`${cx("menu-button")} ${menuOpen ? cx("menu-button-open") : ""}`}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`${cx("menu-line")} ${menuOpen ? cx("menu-line-first-open") : ""}`} />
            <span className={`${cx("menu-line")} ${menuOpen ? cx("menu-line-last-open") : ""}`} />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className={cx("hero")} id="home" aria-label="Welcome to InterviewAI">
          <div className={cx("hero-art")} aria-hidden="true">
            <div className={cx("hero-grid")} />
            <div className={cx("hero-orb")} />
            <div className={cx("hero-ring")} />
            <div className={cx("hero-ring-two")} />
            <div className={cx("hero-glow")} />
          </div>
          <div className={cx("hero-content")}>
            <p className={cx("eyebrow", "eyebrow-light")}>
              <span className={cx("eyebrow-dot")} /> AI MOCK INTERVIEWS · PRACTICE WITH PURPOSE
            </p>
            <h1 className={cx("hero-title")}>
              YOUR NEXT
              <br />
              INTERVIEW
              <br />
              <em className={cx("italic")}>STARTS HERE.</em>
            </h1>
            <div className={cx("hero-bottom")}>
              <p className={cx("hero-description")}>
                Practice role-specific technical, behavioral, and HR
                interviews, find your words, and meet your next opportunity
                with confidence.
              </p>
              <a className={`${cx("pill-button", "pill-light")} group`} href="#experience">
                Explore the experience <span className={cx("link-arrow")} aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <span className={cx("hero-caption")}>ROLE-BASED · TEXT-FIRST · AI-POWERED</span>
          <a className={cx("scroll-cue")} href="#experience" aria-label="Scroll to experience">
            <span className={cx("scroll-line")} />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className={cx("experience", "section-shell")} id="experience">
          <div className={cx("section-heading")}>
            <p className={cx("eyebrow", "eyebrow-dark")}>
              <span className={cx("eyebrow-dot")} /> THE EXPERIENCE <span className={`${cx("eyebrow-dot")} ${cx("eyebrow-dot-last")}`} />
            </p>
            <h2 className={cx("section-title")}>
              Prepare for your next
              <br />
              <em className={cx("italic")}>interview.</em>
            </h2>
            <p className={cx("section-lead")}>
              InterviewAI is designed to help you prepare for technical,
              behavioral, and HR interviews with questions shaped around your
              target role and experience.
            </p>
          </div>
          <article className={cx("feature-card")}>
            <div className={cx("practice-visual")} aria-label="Illustration of a practice question">
              <div className={cx("visual-topline")}>
                <span>INTERVIEWAI / MOCK INTERVIEW</span>
                <span>SESSION 01 · QUESTION 01</span>
              </div>
              <div className={cx("visual-orbit")} />
              <div className={cx("visual-orbit-b")} />
              <div className={cx("visual-core")}>
                <span className={cx("visual-label")}>FRONTEND DEVELOPER</span>
                <strong className={cx("visual-title")}>Think it<br />through.</strong>
                <span className={cx("core-dot")} />
              </div>
              <div className={cx("question-card")}>
                <span className={cx("question-type")}>TECHNICAL · JAVASCRIPT</span>
                <p className={cx("question-text")}>How would you explain a closure?</p>
                <span className={cx("question-arrow")} aria-hidden="true">↗</span>
              </div>
              <span className={cx("visual-stamp")}>YOUR SPACE<br />TO PRACTICE</span>
            </div>
            <div className={cx("feature-copy")}>
              <p className={cx("eyebrow", "eyebrow-dark", "feature-eyebrow")}>
                <span className={cx("eyebrow-dot")} /> YOUR NEXT MOCK INTERVIEW
              </p>
              <h3 className={cx("feature-title")}>
                Practice for
                <br />
                <em className={cx("italic")}>what&apos;s next.</em>
              </h3>
              <p className={cx("feature-description")}>
                Choose an interview type, work through relevant questions, and
                get a clearer picture of how you can improve. The first
                milestone focuses on text-based sessions before voice and
                resume features.
              </p>
              <a className={`${cx("text-link")} group`} href="#process">
                See how it works <span className={cx("link-arrow")} aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className={cx("benefits-section")}>
          <div className={`${cx("section-shell", "benefits-layout")}`}>
            <div className={cx("benefits-intro")}>
              <p className={cx("eyebrow", "eyebrow-light")}>
                <span className={cx("eyebrow-dot")} /> A BETTER WAY TO PREPARE
              </p>
              <h2 className={cx("benefits-title")}>
                Find your
                <br />
                <em className={cx("italic")}>own rhythm.</em>
              </h2>
              <p className={cx("benefits-description")}>
                Configure a mock session for the role you want and turn each
                answer into a useful next step.
              </p>
            </div>
            <div className={cx("benefit-list")}>
              {benefits.map((benefit) => (
                <article className={cx("benefit-row")} key={benefit.number}>
                  <span className={cx("benefit-number")}>{benefit.number}</span>
                  <div>
                    <h3 className={cx("benefit-title")}>{benefit.title}</h3>
                    <p className={cx("benefit-description")}>{benefit.description}</p>
                  </div>
                  <span className={cx("benefit-mark")} aria-hidden="true">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={cx("process", "section-shell")} id="process">
          <div className={cx("section-heading")}>
            <p className={cx("eyebrow", "eyebrow-dark")}>
              <span className={cx("eyebrow-dot")} /> THE PROCESS <span className={`${cx("eyebrow-dot")} ${cx("eyebrow-dot-last")}`} />
            </p>
            <h2 className={cx("section-title")}>
              A little practice.
              <br />
              <em className={cx("italic")}>A lot of possibility.</em>
            </h2>
            <p className={cx("section-lead")}>
              From interview setup to feedback, each stage is designed to help
              you practice with intention.
            </p>
          </div>
          <div className={cx("process-track")}>
            <div className={cx("track-line")} aria-hidden="true" />
            {steps.map(([number, title, description]) => (
              <article className={cx("process-step")} key={number}>
                <span className={cx("process-number")}>{number}</span>
                <span className={cx("process-node")} aria-hidden="true" />
                <h3 className={cx("process-title")}>{title}</h3>
                <p className={cx("process-description")}>{description}</p>
              </article>
            ))}
          </div>
          <div className={cx("process-note")}>
            <span>START WHERE YOU ARE</span>
            <span className={cx("note-line")} aria-hidden="true" />
            <span>GROW AS YOU GO</span>
          </div>
        </section>

        <section className={cx("topics-section", "section-shell")} id="topics">
          <div className={cx("section-heading")}>
            <p className={cx("eyebrow", "eyebrow-dark")}>
              <span className={cx("eyebrow-dot")} /> FIND YOUR FOCUS <span className={`${cx("eyebrow-dot")} ${cx("eyebrow-dot-last")}`} />
            </p>
            <h2 className={cx("section-title")}>
              Ready for the
              <br />
              <em className={cx("italic")}>real questions.</em>
            </h2>
            <p className={cx("section-lead")}>
              Start with the role you want, then focus on the skills and
              question types you want to practice.
            </p>
          </div>
          <div className={cx("topic-grid")}>
            {topics.map((topic, index) => (
              <article
                className={cx("topic-card", topicColors[topic.color][0])}
                key={topic.title}
              >
                <div className={cx("topic-card-top")}>
                  <span>{topic.type}</span>
                  <span>0{index + 1} / 06</span>
                </div>
                <span className={cx("topic-symbol", topicColors[topic.color][1])} aria-hidden="true">
                  {topic.symbol}
                </span>
                <div className={cx("topic-copy")}>
                  <h3 className={cx("topic-title")}>{topic.title}</h3>
                  <p className={cx("topic-description")}>{topic.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={cx("topics-caption")}>
            ONE QUESTION AT A TIME. ONE STEP CLOSER TO WHAT&apos;S NEXT.
          </p>
        </section>

        <section className={cx("community", "section-shell")} id="community">
          <div className={cx("section-heading")}>
            <p className={cx("eyebrow", "eyebrow-dark")}>
              <span className={cx("eyebrow-dot")} /> EVERY CAREER CHAPTER
            </p>
            <h2 className={cx("section-title")}>
              Made for wherever
              <br />
              <em className={cx("italic")}>you&apos;re headed.</em>
            </h2>
            <p className={cx("section-lead")}>
              There&apos;s no single way to get interview-ready. Find a starting
              point that makes sense for you.
            </p>
          </div>
          <div className={cx("audience-grid")}>
            {audiences.map((audience) => (
              <article className={cx("audience-card")} key={audience.number}>
                <div className={cx("audience-card-top")}>
                  <span>{audience.tag}</span>
                  <span>{audience.number}</span>
                </div>
                <div className={cx("audience-emblem")} aria-hidden="true">
                  <span className={cx("audience-number")}>{audience.number}</span>
                  <i className={cx("audience-dot")} />
                </div>
                <h3 className={cx("audience-title")}>{audience.title}</h3>
                <p className={cx("audience-description")}>{audience.description}</p>
                <a className={`${cx("audience-link")} group`} href="#topics" aria-label={`Explore topics for ${audience.title}`}>
                  Explore topics <span className={cx("link-arrow")} aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className={cx("contact-section")} id="contact">
          <div className={cx("contact-art")} aria-hidden="true">
            <span className={cx("contact-ring")} />
            <span className={cx("contact-ring-two")} />
            <span className={cx("contact-ring-three")} />
          </div>
          <div className={cx("contact-content", "section-shell")}>
            <div>
              <p className={cx("eyebrow", "eyebrow-light")}>
                <span className={cx("eyebrow-dot")} /> YOUR NEXT STEP
              </p>
              <h2 className={cx("contact-title")}>
                Ready to feel
                <br />
                <em className={cx("italic")}>more prepared?</em>
              </h2>
              <p className={cx("contact-description")}>
                Choose a target role and interview type, then work through
                questions one at a time. Your first practice session starts
                with text-based interviews.
              </p>
            </div>
            <div className={cx("contact-card")}>
              <span className={cx("contact-label")}>YOUR NEXT MOCK INTERVIEW STARTS HERE</span>
              <div className={cx("contact-mark")} aria-hidden="true">AI<span className={cx("contact-mark-icon")}>✳</span></div>
              <h3 className={cx("contact-card-title")}>Build confidence one interview at a time.</h3>
              <a className={`${cx("pill-button", "contact-button")} group`} href="#topics">
                Explore interview topics <span className={cx("link-arrow")} aria-hidden="true">↗</span>
              </a>
              <span className={cx("contact-foot")}>NO PERFECT ANSWERS REQUIRED</span>
            </div>
          </div>
        </section>
      </main>

      <footer className={cx("site-footer")}>
        <div className={cx("footer-main")}>
          <div className={cx("footer-brand")}>
            <a className={cx("brand")} href="#home" aria-label="InterviewAI home">
              interview<span className={cx("brand-ai")}>AI</span>
              <i className={cx("brand-dot")}>.</i>
            </a>
            <p className={cx("footer-brand-copy")}>
              AI-powered mock interviews to help you prepare for the roles you
              want.
            </p>
            <span className={cx("footer-motto")}>PRACTICE WITH PURPOSE.</span>
          </div>
          <div className={cx("footer-nav")}>
            <span className={cx("footer-nav-heading")}>EXPLORE</span>
            {navigation.slice(0, 4).map(([label, href]) => (
              <a className={cx("footer-link")} href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <a className={`${cx("back-top")} group`} href="#home">
            BACK TO TOP <span className={cx("back-top-arrow")} aria-hidden="true">↑</span>
          </a>
        </div>
        <div className={cx("footer-bottom")}>
          <span>© {new Date().getFullYear()} INTERVIEWAI</span>
          <span>THOUGHTFUL PRACTICE FOR WHAT&apos;S NEXT</span>
        </div>
      </footer>
    </>
  );
}

export default App;
