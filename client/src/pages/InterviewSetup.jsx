import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

const topicOptions = ["JavaScript", "React", "Backend", "System design", "Behavioral", "Problem solving"];

export default function InterviewSetup() {
  const [topics, setTopics] = useState(["JavaScript"]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const data = await api("/interviews", { method: "POST", body: JSON.stringify({
        title: form.get("title"), category: form.get("category"), topics,
        difficulty: form.get("difficulty"), experienceLevel: form.get("experience"),
        questionTypes: [form.get("questionType")], questionCount: Number(form.get("questionCount")),
        durationMinutes: Number(form.get("duration")), interviewMode: "text",
      }) });
      navigate(`/interview/${data.interview.id}`);
    } catch (reason) { setError(reason.message); } finally { setBusy(false); }
  }

  return (
    <div className="mx-auto max-w-[900px] p-5 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Interview setup</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.06em]">Shape your next session.</h1>
      <form className="mt-7 grid gap-5 rounded-3xl border border-violet-100 bg-white p-5 md:grid-cols-2 md:p-8" onSubmit={submit}>
        <label className="text-sm font-bold md:col-span-2">Interview title<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="title" defaultValue="Frontend Developer Practice" /></label>
        <label className="text-sm font-bold">Category<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="category"><option>Technical</option><option>Behavioral</option><option>HR</option><option>Aptitude</option></select></label>
        <label className="text-sm font-bold">Experience level<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="experience"><option>Entry-level</option><option>Mid-level</option><option>Senior</option></select></label>
        <fieldset className="md:col-span-2"><legend className="text-sm font-bold">Topics <span className="ml-1 font-semibold text-slate-500">{topics.length} selected</span></legend><div className="mt-3 flex flex-wrap gap-2">{topicOptions.map((topic) => <button type="button" key={topic} aria-pressed={topics.includes(topic)} onClick={() => setTopics((current) => current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic])} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 ${topics.includes(topic) ? "border-violet-700 bg-violet-700 text-white hover:bg-violet-800" : "border-slate-200 text-slate-600 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"}`}>{topic}</button>)}</div></fieldset>
        <label className="text-sm font-bold">Difficulty<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="difficulty"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        <label className="text-sm font-bold">Question format<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="questionType"><option>Mixed</option><option>Short-answer</option><option>Descriptive</option><option>Coding</option><option>Scenario-based</option></select></label>
        <label className="text-sm font-bold">Number of questions<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="questionCount"><option>5</option><option>10</option><option>15</option></select></label>
        <label className="text-sm font-bold">Duration<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="duration"><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option></select></label>
        {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 md:col-span-2">{error}</p>}
        <button className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white disabled:opacity-60 md:col-span-2" disabled={busy || !topics.length}>{busy ? "Preparing questions..." : "Start interview"}</button>
      </form>
    </div>
  );
}
