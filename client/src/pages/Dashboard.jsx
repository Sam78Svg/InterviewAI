import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [activity, setActivity] = useState([]);
  useEffect(() => {
    api("/dashboard/overview").then(setOverview).catch(() => setOverview({ totalSessions: 0, completedSessions: 0, averageScore: 0, questionsAnswered: 0 }));
    api("/dashboard/activity").then((data) => setActivity(data.activity || [])).catch(() => setActivity([]));
  }, []);
  const cards = [
    ["Interviews", overview?.totalSessions || 0],
    ["Completed", overview?.completedSessions || 0],
    ["Average score", `${overview?.averageScore || 0}%`],
    ["Questions", overview?.questionsAnswered || 0],
  ];
  return (
    <div className="mx-auto max-w-[1200px] p-5 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Your workspace</p><h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.06em]">Keep your momentum.</h1></div>
        <Link className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline-offset-4 active:bg-violet-900" to="/interview/setup">Start interview</Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value]) => <article className="rounded-2xl border border-violet-100 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md" key={label}><p className="text-sm font-semibold text-slate-500">{label}</p><strong className="mt-3 block font-display text-3xl tracking-[-0.05em]">{value}</strong></article>)}
      </div>
      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <article className="rounded-2xl border border-violet-100 bg-white p-6"><h2 className="font-display text-xl font-bold">Recent activity</h2>{activity.length ? <div className="mt-5 space-y-3">{activity.map((item) => <Link className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 transition-colors hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" key={item.id} to={`/interview/${item.id}`}><span className="text-sm font-bold">{item.title}</span><span className="text-xs text-slate-500">{item.status}</span></Link>)}</div> : <p className="mt-5 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">No interviews yet. Create your first practice session.</p>}</article>
        <article className="rounded-2xl bg-violet-700 p-6 text-white"><p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-200">Next step</p><h2 className="mt-3 font-display text-2xl font-extrabold">Practice a focused 10-minute session.</h2><Link className="mt-6 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-violet-800 transition-colors hover:bg-violet-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to="/interview/setup">Configure interview</Link></article>
      </section>
    </div>
  );
}
