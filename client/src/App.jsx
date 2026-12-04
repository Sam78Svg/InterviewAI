import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./AppPolish.css";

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
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="InterviewAI home">
          interview<span>AI</span>
          <i>.</i>
        </a>
        <nav
          className={`site-nav${menuOpen ? " nav-open" : ""}`}
          id="site-navigation"
          aria-label="Main navigation"
        >
          <div className="nav-heading">
            <span>PREPARE FOR WHAT&apos;S NEXT</span>
            <span>INTERVIEWAI · AI MOCK INTERVIEWS</span>
          </div>
          {navigation.map(([label, href], index) => (
            <a href={href} onClick={closeMenu} key={href}>
              <span className="nav-index">0{index + 1}</span>
              <span>{label}</span>
              <span className="nav-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
          <a className="nav-start" href="#topics" onClick={closeMenu}>
            Explore interview topics <span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="#topics" aria-label="Get started with interview practice">
            Get started <span aria-hidden="true">↗</span>
          </a>
          <button
            className={`menu-button${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="home" aria-label="Welcome to InterviewAI">
          <div className="hero-art" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-orb" />
            <div className="hero-ring hero-ring-one" />
            <div className="hero-ring hero-ring-two" />
            <div className="hero-glow" />
          </div>
          <div className="hero-content">
            <p className="eyebrow eyebrow-light">
              <span /> AI MOCK INTERVIEWS · PRACTICE WITH PURPOSE
            </p>
            <h1>
              YOUR NEXT
              <br />
              INTERVIEW
              <br />
              <em>STARTS HERE.</em>
            </h1>
            <div className="hero-bottom">
              <p>
                Practice role-specific technical, behavioral, and HR
                interviews, find your words, and meet your next opportunity
                with confidence.
              </p>
              <a className="pill-button pill-light" href="#experience">
                Explore the experience <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <span className="hero-caption">ROLE-BASED · TEXT-FIRST · AI-POWERED</span>
          <a className="scroll-cue" href="#experience" aria-label="Scroll to experience">
            <span />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section className="experience section-shell" id="experience">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">
              <span /> THE EXPERIENCE <span />
            </p>
            <h2>
              Prepare for your next
              <br />
              <em>interview.</em>
            </h2>
            <p className="section-lead">
              InterviewAI is designed to help you prepare for technical,
              behavioral, and HR interviews with questions shaped around your
              target role and experience.
            </p>
          </div>
          <article className="feature-card">
            <div className="practice-visual" aria-label="Illustration of a practice question">
              <div className="visual-topline">
                <span>INTERVIEWAI / MOCK INTERVIEW</span>
                <span>SESSION 01 · QUESTION 01</span>
              </div>
              <div className="visual-orbit visual-orbit-a" />
              <div className="visual-orbit visual-orbit-b" />
              <div className="visual-core">
                <span>FRONTEND DEVELOPER</span>
                <strong>Think it<br />through.</strong>
                <span className="core-dot" />
              </div>
              <div className="question-card">
                <span>TECHNICAL · JAVASCRIPT</span>
                <p>How would you explain a closure?</p>
                <span className="question-arrow" aria-hidden="true">↗</span>
              </div>
              <span className="visual-stamp">YOUR SPACE<br />TO PRACTICE</span>
            </div>
            <div className="feature-copy">
              <p className="eyebrow eyebrow-dark">
                <span /> YOUR NEXT MOCK INTERVIEW
              </p>
              <h3>
                Practice for
                <br />
                <em>what&apos;s next.</em>
              </h3>
              <p>
                Choose an interview type, work through relevant questions, and
                get a clearer picture of how you can improve. The first
                milestone focuses on text-based sessions before voice and
                resume features.
              </p>
              <a className="text-link" href="#process">
                See how it works <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </section>

        <section className="benefits-section">
          <div className="section-shell benefits-layout">
            <div className="benefits-intro">
              <p className="eyebrow eyebrow-light">
                <span /> A BETTER WAY TO PREPARE
              </p>
              <h2>
                Find your
                <br />
                <em>own rhythm.</em>
              </h2>
              <p>
                Configure a mock session for the role you want and turn each
                answer into a useful next step.
              </p>
            </div>
            <div className="benefit-list">
              {benefits.map((benefit) => (
                <article className="benefit-row" key={benefit.number}>
                  <span className="benefit-number">{benefit.number}</span>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                  <span className="benefit-mark" aria-hidden="true">✳</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-shell" id="process">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">
              <span /> THE PROCESS <span />
            </p>
            <h2>
              A little practice.
              <br />
              <em>A lot of possibility.</em>
            </h2>
            <p className="section-lead">
              From interview setup to feedback, each stage is designed to help
              you practice with intention.
            </p>
          </div>
          <div className="process-track">
            <div className="track-line" aria-hidden="true" />
            {steps.map(([number, title, description]) => (
              <article className="process-step" key={number}>
                <span className="process-number">{number}</span>
                <span className="process-node" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="process-note">
            <span>START WHERE YOU ARE</span>
            <span className="note-line" aria-hidden="true" />
            <span>GROW AS YOU GO</span>
          </div>
        </section>

        <section className="topics-section section-shell" id="topics">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">
              <span /> FIND YOUR FOCUS <span />
            </p>
            <h2>
              Ready for the
              <br />
              <em>real questions.</em>
            </h2>
            <p className="section-lead">
              Start with the role you want, then focus on the skills and
              question types you want to practice.
            </p>
          </div>
          <div className="topic-grid">
            {topics.map((topic, index) => (
              <article
                className={`topic-card topic-${topic.color}`}
                key={topic.title}
              >
                <div className="topic-card-top">
                  <span>{topic.type}</span>
                  <span>0{index + 1} / 06</span>
                </div>
                <span className="topic-symbol" aria-hidden="true">
                  {topic.symbol}
                </span>
                <div className="topic-card-copy">
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="topics-caption">
            ONE QUESTION AT A TIME. ONE STEP CLOSER TO WHAT&apos;S NEXT.
          </p>
        </section>

        <section className="community section-shell" id="community">
          <div className="section-heading">
            <p className="eyebrow eyebrow-dark">
              <span /> EVERY CAREER CHAPTER
            </p>
            <h2>
              Made for wherever
              <br />
              <em>you&apos;re headed.</em>
            </h2>
            <p className="section-lead">
              There&apos;s no single way to get interview-ready. Find a starting
              point that makes sense for you.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map((audience) => (
              <article className="audience-card" key={audience.number}>
                <div className="audience-card-top">
                  <span>{audience.tag}</span>
                  <span>{audience.number}</span>
                </div>
                <div className="audience-emblem" aria-hidden="true">
                  <span>{audience.number}</span>
                  <i />
                </div>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
                <a href="#topics" aria-label={`Explore topics for ${audience.title}`}>
                  Explore topics <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-art" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="contact-content section-shell">
            <div>
              <p className="eyebrow eyebrow-light">
                <span /> YOUR NEXT STEP
              </p>
              <h2>
                Ready to feel
                <br />
                <em>more prepared?</em>
              </h2>
              <p className="contact-lead">
                Choose a target role and interview type, then work through
                questions one at a time. Your first practice session starts
                with text-based interviews.
              </p>
            </div>
            <div className="contact-card">
              <span className="contact-card-label">YOUR NEXT MOCK INTERVIEW STARTS HERE</span>
              <div className="contact-card-mark" aria-hidden="true">IA<span>✳</span></div>
              <h3>Build confidence one interview at a time.</h3>
              <a className="pill-button pill-light" href="#topics">
                Explore interview topics <span aria-hidden="true">↗</span>
              </a>
              <span className="contact-card-foot">NO PERFECT ANSWERS REQUIRED</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home" aria-label="InterviewAI home">
              interview<span>AI</span>
              <i>.</i>
            </a>
            <p>
              AI-powered mock interviews to help you prepare for the roles you
              want.
            </p>
            <span className="footer-motto">PRACTICE WITH PURPOSE.</span>
          </div>
          <div className="footer-nav">
            <span>EXPLORE</span>
            {navigation.slice(0, 4).map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <a className="back-top" href="#home">
            BACK TO TOP <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} INTERVIEWAI</span>
          <span>THOUGHTFUL PRACTICE FOR WHAT&apos;S NEXT</span>
        </div>
      </footer>
    </>
  );
}

export default App;
