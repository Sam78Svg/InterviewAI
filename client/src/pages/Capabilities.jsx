import { Link } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";

const capabilities = [
  {
    number: "01",
    label: "PRACTICE AREAS",
    title: "Choose what matters to you",
    description: "Build a session around JavaScript, React, backend, system design, problem solving, or behavioral topics. Choose technical, behavioral, HR, or aptitude categories.",
    color: "bg-violet-100",
  },
  {
    number: "02",
    label: "SESSION CONTROL",
    title: "Make the session yours",
    description: "Choose difficulty, experience level, question style, question count, and duration. Answer in text, request a hint, skip, and move forward when you are ready.",
    color: "bg-sky-100",
  },
  {
    number: "03",
    label: "ANSWER FEEDBACK",
    title: "Learn what to work on next",
    description: "With Gemini configured, get a score, accuracy, clarity, demonstrated understanding, specific strengths and gaps, and a suggested answer. Evaluation criteria adapt to technical and behavioral questions.",
    color: "bg-emerald-100",
  },
  {
    number: "04",
    label: "SESSION HISTORY",
    title: "Pick up where you left off",
    description: "Review past sessions, answers, feedback, and reports in your history and dashboard. Supabase-backed records persist when the project database is configured.",
    color: "bg-amber-100",
  },
];

const formats = [
  ["Short answer", "Explain a concept clearly and directly."],
  ["Descriptive", "Organize a deeper explanation or comparison."],
  ["Scenario-based", "Talk through a realistic situation and your decisions."],
  ["Coding or mixed", "Practice with the question format selected for the session."],
];

export default function Capabilities() {
  return (
    <PublicPageLayout>
      <section className="relative overflow-hidden bg-[#f3efff] px-[5%] py-[104px] max-[640px]:px-[22px] max-[640px]:py-[76px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[18%] -top-[50%] h-[170%] w-[75%] rotate-[-18deg] rounded-[50%] border border-violet-300/70" />
        <div className="relative mx-auto max-w-[1200px]">
          <p className="flex items-center gap-2.5 text-[0.66rem] font-bold tracking-[0.17em] text-slate-600">
            <span className="size-[7px] rounded-full bg-violet-500" /> CAPABILITIES
          </p>
          <h1 className="my-6 max-w-[950px] font-display text-[clamp(3.5rem,8vw,7.5rem)] font-extrabold leading-[0.94] tracking-[-0.083em]">
            A focused space
            <br />
            <em className="font-serif font-normal tracking-[-0.07em]">to get interview-ready.</em>
          </h1>
          <p className="max-w-[660px] text-[1.05rem] leading-[1.8] text-slate-700">
            InterviewAI brings role-focused practice, answer feedback, and session history together in a simple text-first workflow.
          </p>
        </div>
      </section>

      <section aria-label="InterviewAI capabilities" className="px-[5%] py-[100px] max-[640px]:px-[22px] max-[640px]:py-[72px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-4 max-[700px]:grid-cols-1">
          {capabilities.map((item) => (
            <article className={`${item.color} min-h-[285px] rounded-2xl border border-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg max-[640px]:min-h-0 max-[640px]:p-6`} key={item.number}>
              <div className="flex justify-between text-[0.6rem] font-bold tracking-[0.15em] text-slate-600">
                <span>{item.label}</span><span>{item.number} / 04</span>
              </div>
              <h2 className="mb-3 mt-12 font-display text-3xl font-extrabold tracking-[-0.06em] max-[640px]:mt-8 max-[640px]:text-2xl">{item.title}</h2>
              <p className="mb-0 max-w-[500px] text-[0.94rem] leading-[1.75] text-slate-700">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-[5%] py-[96px] max-[640px]:px-[22px] max-[640px]:py-[68px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[0.8fr_1.2fr] gap-16 max-[800px]:grid-cols-1 max-[800px]:gap-8">
          <div>
            <p className="text-[0.66rem] font-bold tracking-[0.17em] text-violet-700">QUESTION FORMATS</p>
            <h2 className="mb-0 mt-4 font-display text-[clamp(2.6rem,5vw,4.7rem)] font-extrabold leading-[1] tracking-[-0.075em]">
              Practice how you&apos;ll <em className="font-serif font-normal">think.</em>
            </h2>
          </div>
          <div className="border-t border-violet-200">
            {formats.map(([title, description], index) => (
              <article className="grid grid-cols-[45px_1fr] gap-4 border-b border-violet-200 py-5" key={title}>
                <span className="pt-1 text-xs font-bold text-violet-700">0{index + 1}</span>
                <div>
                  <h3 className="mb-1 font-display text-lg font-bold tracking-[-0.04em]">{title}</h3>
                  <p className="mb-0 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mx-auto mb-0 mt-10 max-w-[1200px] text-sm leading-6 text-slate-500">
          The current experience is text-first. Voice interviews and resume analysis are not available yet. AI evaluation requires a working Gemini API configuration; without it, feedback is clearly marked as demo feedback.
        </p>
      </section>

      <section className="px-[5%] py-[76px] max-[640px]:px-[22px]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#fff7ed] p-8 max-[640px]:p-6">
          <div>
            <p className="mb-2 text-[0.65rem] font-bold tracking-[0.16em] text-violet-700">PUT IT INTO PRACTICE</p>
            <h2 className="mb-0 font-display text-3xl font-extrabold tracking-[-0.06em]">Choose your next challenge.</h2>
          </div>
          <Link className="inline-flex min-h-12 items-center gap-4 rounded-full bg-violet-700 px-6 text-sm font-bold text-white transition hover:bg-violet-800" to="/login">
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </PublicPageLayout>
  );
}
