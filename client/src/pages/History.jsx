import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api";

export default function History() {
  const [interviews, setInterviews] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    api("/interviews").then((data) => setInterviews(data.interviews || [])).catch(() => setInterviews([]));
  }, []);

  useEffect(() => {
    const id = searchParams.get("completed");
    if (id) api(`/interviews/${id}/report`).then((data) => setSelectedReport(data.report)).catch(() => setSelectedReport(null));
  }, [searchParams]);

  return (
    <div className="mx-auto max-w-[1100px] p-5 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Interview history</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.06em]">Review your practice.</h1>
      {selectedReport && <article className="mt-7 rounded-3xl border border-violet-100 bg-violet-700 p-6 text-white"><p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-200">Latest report</p><div className="mt-3 flex items-end justify-between gap-4"><h2 className="font-display text-2xl font-bold">Overall performance</h2><strong className="text-4xl">{selectedReport.percentage}%</strong></div><p className="mt-4 text-sm text-violet-100">{selectedReport.recommendations?.[0]}</p></article>}
      <div className="mt-7 space-y-3">
        {interviews.map((item) => <article className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-100 bg-white p-5 transition-colors hover:border-violet-200 hover:bg-violet-50/30 hover:shadow-sm" key={item.id}><div><h2 className="font-bold">{item.title}</h2><p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.status === "completed" ? "bg-emerald-50 text-emerald-700" : item.status === "in_progress" ? "bg-violet-50 text-violet-800" : "bg-slate-100 text-slate-600"}`}>{item.status?.replaceAll("_", " ") || "Unknown"}</span><span>{item.answers.length} answers</span></p></div><Link className="inline-flex min-h-11 items-center justify-center rounded-lg border border-violet-200 px-4 text-sm font-bold text-violet-700 transition-colors hover:bg-violet-100 hover:text-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" to={`/interview/${item.id}`}>Open</Link></article>)}
        {!interviews.length && <p className="rounded-2xl border border-violet-100 bg-white p-8 text-center text-sm text-slate-500">Your completed and active interviews will appear here.</p>}
      </div>
    </div>
  );
}
