import { Link } from "react-router-dom";
import PublicPageLayout from "../components/PublicPageLayout";

const steps = [
  {
    number: "01",
    title: "Set your direction",
    description: "Choose an interview category, target topics, experience level, and difficulty. Name your session and decide how many questions and how much time you want.",
    detail: "Make the practice relevant to the role you want, or start with a topic you want to strengthen.",
  },
  {
    number: "02",
    title: "Meet one question at a time",
    description: "Start a text-first session and work through questions one by one. Take a moment to explain your reasoning in your own words.",
    detail: "Questions are tailored to the selected category, topics, and difficulty.",
  },
  {
    number: "03",
    title: "Answer or skip",
    description: "Submit an answer to receive an evaluation, or skip a question if you want to keep moving. Either way, you choose when to continue.",
    detail: "After responding or skipping, use Next question to advance. The next question will not appear automatically.",
  },
  {
    number: "04",
    title: "Review useful feedback",
    description: "When Gemini is configured, review a score, strengths, areas to improve, and a suggested answer. If AI is unavailable, the app clearly labels its demo feedback.",
    detail: "A model answer is an example to learn from, not a required script to memorize.",
  },
  {
    number: "05",
    title: "Reflect and practice again",
    description: "Finish the session to review your report, then revisit the history and transcript to see what you have worked on.",
    detail: "Supabase persistence depends on the project being configured; demo-mode data is temporary.",
  },
];

export default function Process() {
  return (
    <PublicPageLayout>
      <section className="relative overflow-hidden bg-[#fff9f1] px-[5%] py-[104px] max-[640px]:px-[22px] max-[640px]:py-[76px]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-[12%] -top-[45%] size-[min(70vw,780px)] rounded-full bg-[radial-gradient(circle_at_35%_30%,#fef3c7_0%,#f9a8d4_32%,#a78bfa_68%,#7dd3fc_100%)] opacity-60 blur-[1px]" />
        <div className="relative mx-auto max-w-[1200px]">
          <p className="flex items-center gap-2.5 text-[0.66rem] font-bold tracking-[0.17em] text-slate-600">
            <span className="size-[7px] rounded-full bg-violet-500" /> THE PROCESS
          </p>
          <h1 className="my-6 max-w-[920px] font-display text-[clamp(3.5rem,8vw,7.5rem)] font-extrabold leading-[0.94] tracking-[-0.083em]">
            Practice with purpose.
            <br />
            <em className="font-serif font-normal tracking-[-0.07em]">Grow with every answer.</em>
          </h1>
          <p className="max-w-[660px] text-[1.05rem] leading-[1.8] text-slate-700">
            A clear, text-first interview flow: choose what to practice, work through focused questions, then use feedback and your history to decide what comes next.
          </p>
          <Link className="mt-8 inline-flex min-h-12 items-center gap-4 rounded-full bg-violet-700 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800" to="/login">
            Start a practice session <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="process-steps" className="px-[5%] py-[112px] max-[640px]:px-[22px] max-[640px]:py-[76px]">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-center text-[0.66rem] font-bold tracking-[0.17em] text-violet-700">FROM SETUP TO REFLECTION</p>
          <h2 className="mx-auto mt-4 max-w-[800px] text-center font-display text-[clamp(2.7rem,6vw,5.4rem)] font-extrabold leading-[1] tracking-[-0.075em]" id="process-steps">
            Five steps. <em className="font-serif font-normal">Your pace.</em>
          </h2>
          <div className="mt-16 border-t border-violet-200">
            {steps.map((step) => (
              <article className="grid grid-cols-[70px_0.85fr_1.15fr] gap-7 border-b border-violet-200 py-8 max-[640px]:grid-cols-[42px_1fr] max-[640px]:gap-x-4 max-[640px]:gap-y-2" key={step.number}>
                <span className="pt-1 text-sm font-bold text-violet-700">{step.number}</span>
                <h3 className="font-display text-[1.45rem] font-bold tracking-[-0.045em] max-[640px]:text-xl">{step.title}</h3>
                <div>
                  <p className="m-0 text-[0.94rem] leading-[1.75] text-slate-700">{step.description}</p>
                  <p className="mb-0 mt-3 text-[0.84rem] leading-[1.7] text-slate-500">{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f3efff] px-[5%] py-[88px] max-[640px]:px-[22px] max-[640px]:py-[64px]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8">
          <div>
            <p className="text-[0.66rem] font-bold tracking-[0.17em] text-violet-700">READY WHEN YOU ARE</p>
            <h2 className="mb-0 mt-3 font-display text-4xl font-extrabold tracking-[-0.07em] max-[640px]:text-3xl">Start with one question.</h2>
          </div>
          <Link className="inline-flex min-h-12 items-center gap-4 rounded-full bg-[#18171f] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-800" to="/login">
            Get started <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </PublicPageLayout>
  );
}
