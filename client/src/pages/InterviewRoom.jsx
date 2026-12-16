import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function InterviewRoom() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [messages, setMessages] = useState([]);
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [awaitingNext, setAwaitingNext] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [seconds, setSeconds] = useState(30 * 60);
  const bottomRef = useRef(null);

  useEffect(() => {
    api(`/interviews/${id}`).then((data) => {
      const loaded = data.interview;
      setInterview(loaded);
      setMessages(loaded.messages || []);
      setAwaitingNext(Boolean(loaded.awaitingNext));
      if (loaded.expiresAt) setSeconds(Math.max(0, Math.ceil((new Date(loaded.expiresAt).getTime() - Date.now()) / 1000)));
    }).catch(() => navigate("/dashboard"));
  }, [id, navigate]);

  useEffect(() => {
    if (!interview || interview.status === "completed") return undefined;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [interview]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function start() {
    setBusy(true);
    setRequestError("");
    try {
      const data = await api(`/interviews/${id}/start`, { method: "POST", body: "{}" });
      setInterview(data.interview);
      setMessages(data.interview.messages);
      setSeconds((data.interview.configurationSnapshot.durationMinutes || 30) * 60);
      setAwaitingNext(Boolean(data.interview.awaitingNext));
    } catch (reason) {
      setRequestError(reason.message);
    } finally { setBusy(false); }
  }

  async function submit(event) {
    event.preventDefault();
    if (!answer.trim()) return;
    setBusy(true);
    setRequestError("");
    try {
      const data = await api(`/interviews/${id}/answer`, { method: "POST", body: JSON.stringify({ answerText: answer }) });
      setMessages(data.messages);
      setAwaitingNext(data.awaitingNext);
      setAnswer("");
    } catch (reason) {
      setRequestError(reason.message);
    } finally { setBusy(false); }
  }

  async function next() {
    setBusy(true);
    setRequestError("");
    try {
      const data = await api(`/interviews/${id}/next`, { method: "POST", body: "{}" });
      setMessages(data.messages);
      setAwaitingNext(false);
      setInterview((current) => ({
        ...current,
        currentQuestionIndex: data.currentQuestionIndex,
        status: data.completed ? "completed" : current.status,
      }));
    } catch (reason) {
      setRequestError(reason.message);
    } finally { setBusy(false); }
  }

  async function complete() {
    setBusy(true);
    setRequestError("");
    try {
      await api(`/interviews/${id}/complete`, { method: "POST", body: "{}" });
      navigate(`/history?completed=${id}`);
    } catch (reason) {
      setRequestError(reason.message);
    } finally { setBusy(false); }
  }

  async function requestHint() {
    setRequestError("");
    try {
      const data = await api(`/interviews/${id}/hint`, { method: "POST", body: "{}" });
      setMessages(data.messages);
    } catch (reason) {
      setRequestError(reason.message);
    }
  }

  async function skip() {
    setBusy(true);
    setRequestError("");
    try {
      const data = await api(`/interviews/${id}/skip`, { method: "POST", body: "{}" });
      setMessages(data.messages);
      setAwaitingNext(data.awaitingNext);
    } catch (reason) {
      setRequestError(reason.message);
    } finally { setBusy(false); }
  }

  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const questionNumber = interview?.currentQuestionIndex ? interview.currentQuestionIndex + 1 : 1;
  const total = interview?.questions?.length || 0;

  return (
    <div className="mx-auto flex max-w-[1100px] flex-col p-4 md:h-[calc(100vh-72px)] md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-100 bg-white px-5 py-4">
        <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-700">Question {questionNumber} of {total}</p><h1 className="mt-1 font-display text-xl font-bold">{interview?.title || "Mock interview"}</h1></div>
        <div className="flex items-center gap-2"><span className={`rounded-lg px-3 py-2 text-sm font-bold tabular-nums ${interview?.status === "in_progress" && seconds <= 60 ? "bg-rose-100 text-rose-900" : interview?.status === "in_progress" && seconds <= 300 ? "bg-amber-100 text-amber-900" : "bg-slate-100 text-slate-800"}`} role="timer" aria-label={interview?.status === "in_progress" && seconds <= 60 ? "One minute or less remaining" : interview?.status === "in_progress" && seconds <= 300 ? "Five minutes or less remaining" : "Time remaining"}>{time}</span><button className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold transition-colors hover:border-violet-300 hover:bg-violet-50" onClick={requestHint}>Hint</button></div>
      </div>
      <div className="mt-4 flex flex-1 flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white">
        <div className="flex-1 overflow-y-auto p-5 md:p-7">
          {messages.length === 0 ? (
            <div className="grid h-full place-items-center text-center"><div><p className="text-sm font-bold text-violet-700">AI interviewer ready</p><h2 className="mt-2 font-display text-2xl font-extrabold">Start when you are ready.</h2><button className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" disabled={busy} onClick={start}>Begin interview</button></div></div>
          ) : <div className="space-y-4">{messages.map((message, index) => <div key={`${message.id || message.role}-${index}`} className={`max-w-[92%] break-words whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm md:max-w-[78%] ${message.role === "assistant" ? message.type === "hint" ? "border border-amber-200 bg-amber-50 text-amber-950" : "border border-violet-100 bg-violet-50 text-slate-800" : "ml-auto bg-violet-700 text-white"}`}><span className="mb-1 block text-[0.62rem] font-bold uppercase tracking-[0.12em] opacity-60">{message.role === "assistant" ? message.type === "hint" ? "Interviewer hint" : "AI interviewer" : "You"}</span>{message.type === "evaluation" && message.evaluation ? <div className="space-y-3"><p>{message.evaluation.feedback}</p><p className="font-bold text-violet-800">Score: {message.evaluation.score}/{message.evaluation.maximum_marks}{message.evaluation.evaluation_mode === "demo" ? " · Demo feedback" : ""}</p>{message.evaluation.strengths?.length > 0 && <p><strong>Strengths:</strong> {message.evaluation.strengths.join(" ")}</p>}{message.evaluation.weaknesses?.length > 0 && <p><strong>To improve:</strong> {message.evaluation.weaknesses.join(" ")}</p>}<div className="rounded-xl border border-violet-100 bg-white/80 p-3"><strong>Suggested answer</strong><p className="mb-0 mt-1 whitespace-pre-wrap">{message.evaluation.model_answer}</p></div></div> : message.content}</div>)}</div>}
          <div ref={bottomRef} />
        </div>
        {requestError && <p className="mx-4 mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700" role="alert">{requestError}</p>}
        {interview?.status === "in_progress" && interview.currentQuestionIndex < total && awaitingNext && <div className="border-t border-violet-100 p-4 text-right"><button className="rounded-xl bg-violet-700 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:opacity-60" disabled={busy} onClick={next}>{busy ? "Loading..." : "Next question"}</button></div>}
        {interview?.status === "in_progress" && interview.currentQuestionIndex < total && !awaitingNext && <form className="border-t border-violet-100 p-4" onSubmit={submit}><textarea className="min-h-[100px] w-full resize-y rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-violet-500" placeholder="Type your answer..." value={answer} onChange={(event) => setAnswer(event.target.value)} /><div className="mt-3 flex flex-wrap justify-between gap-2"><button type="button" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700" onClick={skip} disabled={busy}>Skip question</button><button className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 disabled:opacity-60" disabled={busy || !answer.trim()}>{busy ? "Evaluating..." : "Submit answer"}</button></div></form>}
        {interview?.status === "completed" && <div className="border-t border-violet-100 p-5 text-center"><button className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" onClick={complete}>View report</button></div>}
      </div>
    </div>
  );
}
