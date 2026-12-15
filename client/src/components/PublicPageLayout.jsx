import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const publicNavigation = [
  { label: "Home", to: "/" },
  { label: "Process", to: "/process" },
  { label: "Capabilities", to: "/capabilities" },
  { label: "Contact", to: "/contact" },
];

function Brand({ className = "" }) {
  return (
    <span className={`font-display text-2xl font-extrabold tracking-[-0.09em] ${className}`}>
      interview<span className="tracking-[-0.07em]">AI</span>
      <i className="text-violet-600 not-italic">.</i>
    </span>
  );
}

export default function PublicPageLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white text-[#18171f]">
      <a
        className="fixed left-3 top-3 z-[100] -translate-y-[calc(100%+16px)] rounded-lg border border-violet-700 bg-white px-3.5 py-2.5 text-sm font-bold shadow-lg transition-transform focus:translate-y-0"
        href="#main-content"
      >
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-30 flex h-[88px] items-center justify-between border-b border-violet-100/80 bg-white/90 px-[5%] shadow-sm backdrop-blur-xl max-[900px]:h-[76px] max-[900px]:px-6 max-[640px]:h-[70px] max-[640px]:px-[14px]">
        <Link to="/" aria-label="InterviewAI home">
          <Brand />
        </Link>
        <nav
          id="public-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute right-6 top-[calc(100%+8px)] z-30 w-[min(440px,calc(100vw-48px))] flex-col overflow-y-auto rounded-2xl border border-violet-100 bg-white/95 p-5 shadow-2xl backdrop-blur-xl min-[901px]:static min-[901px]:flex min-[901px]:w-auto min-[901px]:flex-row min-[901px]:items-center min-[901px]:gap-[clamp(18px,2.7vw,46px)] min-[901px]:overflow-visible min-[901px]:rounded-none min-[901px]:border-0 min-[901px]:bg-transparent min-[901px]:p-0 min-[901px]:shadow-none`}
        >
          {publicNavigation.map(({ label, to }) => (
            <NavLink
              className={({ isActive }) => `border-t border-violet-100 py-3 text-[0.91rem] font-semibold transition-colors hover:text-violet-700 min-[901px]:border-0 min-[901px]:py-2 ${isActive ? "text-violet-800" : "text-slate-700"}`}
              end={to === "/"}
              key={to}
              onClick={() => setMenuOpen(false)}
              to={to}
            >
              {label}
            </NavLink>
          ))}
          <Link
            className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-700 px-5 text-sm font-bold text-white transition hover:bg-violet-800 min-[901px]:hidden"
            onClick={() => setMenuOpen(false)}
            to="/login"
          >
            Get started
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-violet-700 px-[22px] text-[0.83rem] font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-lg max-[640px]:min-h-11 max-[640px]:px-[13px] max-[640px]:text-[0.69rem]"
            to="/login"
          >
            Get started <span aria-hidden="true">↗</span>
          </Link>
          <button
            aria-controls="public-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="hidden size-11 flex-col items-center justify-center gap-1.5 rounded-full border border-violet-200 bg-white min-[901px]:hidden max-[900px]:flex"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className={`h-px w-[18px] bg-current transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-[18px] bg-current transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <main className="pt-[88px] max-[900px]:pt-[76px] max-[640px]:pt-[70px]" id="main-content">
        {children}
      </main>

      <footer className="bg-[#f3efff] px-[5%] pb-6 pt-[62px] max-[640px]:px-[22px] max-[640px]:pb-5 max-[640px]:pt-[43px]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-[1.2fr_0.65fr_0.65fr] gap-[8%] pb-[54px] max-[640px]:grid-cols-2 max-[640px]:gap-x-[22px] max-[640px]:gap-y-[35px] max-[640px]:pb-[35px]">
          <div className="max-[640px]:col-span-full">
            <Link aria-label="InterviewAI home" to="/">
              <Brand />
            </Link>
            <p className="my-[17px] max-w-[340px] text-[0.88rem] leading-[1.7] text-slate-700 max-[640px]:max-w-[280px] max-[640px]:text-[0.81rem]">
              AI-powered mock interviews to help you prepare for the roles you want.
            </p>
            <span className="text-[0.56rem] font-bold tracking-[0.14em] text-violet-700">
              PRACTICE WITH PURPOSE.
            </span>
          </div>
          <nav aria-label="Explore" className="flex flex-col items-start gap-[13px] max-[640px]:gap-[11px]">
            <span className="mb-1 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600">EXPLORE</span>
            {publicNavigation.map(({ label, to }) => (
              <Link
                className="text-[0.82rem] text-slate-700 transition hover:text-violet-700 hover:underline hover:underline-offset-4 max-[640px]:inline-flex max-[640px]:min-h-11 max-[640px]:items-center max-[640px]:text-[0.77rem]"
                key={to}
                to={to}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            className="flex items-start justify-end gap-3 text-[0.56rem] font-bold tracking-[0.14em] text-slate-600 transition hover:text-violet-700 max-[640px]:min-h-11 max-[640px]:items-center max-[640px]:self-end max-[640px]:text-[0.49rem] group"
            to="/"
          >
            BACK TO HOME
            <span aria-hidden="true" className="text-[0.9rem] text-violet-700 transition-transform group-hover:-translate-y-0.5">
              ↑
            </span>
          </Link>
        </div>
        <div className="mx-auto flex max-w-[1500px] justify-between gap-[18px] border-t border-violet-200 pt-[21px] text-[0.55rem] font-bold tracking-[0.12em] text-slate-600 max-[640px]:flex-col max-[640px]:gap-[9px] max-[640px]:pt-[17px] max-[640px]:text-[0.48rem]">
          <span>© {new Date().getFullYear()} INTERVIEWAI</span>
          <span>THOUGHTFUL PRACTICE FOR WHAT&apos;S NEXT</span>
        </div>
      </footer>
    </div>
  );
}
