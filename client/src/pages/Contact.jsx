import { Link } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";

export default function Contact() {
  return (
    <PublicPageLayout>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_48%_112%,#fbcfe8_0%,transparent_52%),#fff7ed] px-[5%] py-[110px] max-[640px]:px-[22px] max-[640px]:py-[76px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[5%] -top-[38%] h-[164%] w-[59%] max-[640px]:-right-[46%] max-[640px]:-top-[10%] max-[640px]:h-[92%] max-[640px]:w-[122%]">
          <span className="absolute inset-[6%] rotate-[-25deg] rounded-[50%] border border-violet-500/30" />
          <span className="absolute inset-[14%] rotate-[21deg] rounded-[50%] border border-violet-500/25" />
          <span className="absolute inset-[23%] rotate-[-12deg] rounded-[50%] border border-violet-500/20" />
        </div>
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-[1fr_0.8fr] items-center gap-[10%] max-[760px]:grid-cols-1 max-[760px]:gap-10">
          <div>
            <p className="flex items-center gap-2.5 text-[0.66rem] font-bold tracking-[0.17em] text-slate-600">
              <span className="size-[7px] rounded-full bg-violet-500" /> CONTACT
            </p>
            <h1 className="my-6 font-display text-[clamp(3.5rem,7vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.083em]">
              Let&apos;s make
              <br />
              <em className="font-serif font-normal tracking-[-0.07em]">practice better.</em>
            </h1>
            <p className="max-w-[560px] text-[1.02rem] leading-[1.8] text-slate-700">
              Have a question, found a bug, or want to suggest an improvement? Use the project issue tracker so your message can be followed up in context.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-8 shadow-lg backdrop-blur max-[640px]:p-6">
            <span className="text-[0.6rem] font-bold tracking-[0.15em] text-violet-700">PROJECT SUPPORT</span>
            <h2 className="mb-3 mt-5 font-display text-3xl font-extrabold tracking-[-0.06em]">Tell us what you need.</h2>
            <p className="mb-7 text-sm leading-6 text-slate-600">
              Open an issue for support, feedback, or feature ideas. Please don&apos;t include passwords, API keys, or other sensitive information.
            </p>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-[#18171f] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800"
              href="https://github.com/Sam78Svg/AiInterviewer/issues"
              rel="noreferrer"
              target="_blank"
            >
              Open project issues <span aria-hidden="true">↗</span>
            </a>
            <p className="mb-0 mt-5 text-xs leading-5 text-slate-500">
              You&apos;ll leave InterviewAI and open GitHub in a new tab.
            </p>
          </div>
        </div>
      </section>

      <section className="px-[5%] py-[84px] max-[640px]:px-[22px] max-[640px]:py-[64px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-5 max-[640px]:grid-cols-1">
          <article className="rounded-2xl border border-violet-100 bg-white p-7">
            <p className="mb-2 text-[0.62rem] font-bold tracking-[0.15em] text-violet-700">NEED TO GET STARTED?</p>
            <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.055em]">Try a practice session.</h2>
            <p className="mb-5 text-sm leading-6 text-slate-600">Create an account or sign in to configure your first mock interview.</p>
            <Link className="font-bold text-violet-700 hover:text-violet-900" to="/login">Go to sign in <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="rounded-2xl border border-violet-100 bg-violet-50 p-7">
            <p className="mb-2 text-[0.62rem] font-bold tracking-[0.15em] text-violet-700">REPORTING A BUG?</p>
            <h2 className="mb-3 font-display text-2xl font-extrabold tracking-[-0.055em]">Share useful context.</h2>
            <p className="mb-0 text-sm leading-6 text-slate-600">Include what you expected, what happened, and the steps to reproduce it. Remove personal data and secrets from screenshots or logs.</p>
          </article>
        </div>
      </section>
    </PublicPageLayout>
  );
}
