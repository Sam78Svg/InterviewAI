import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const apiBase = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const savedReportId = new URLSearchParams(location.search).get("report");

async function api(path, options) {
  const response = await fetch(apiBase + "/api" + path, {
    signal: AbortSignal.timeout(120_000),
    ...options,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw new Error(
      data?.error ?? "The server is unavailable. Try again in a moment.",
    );
  return data;
}

function App() {
  const [difficulty, setDifficulty] = useState("beginner");
  const [session, setSession] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [report, setReport] = useState(null);
  const [busy, setBusy] = useState(savedReportId ? "Opening report…" : "");
  const [error, setError] = useState("");

  async function run(label, action) {
    setBusy(label);
    setError("");
    try {
      await action();
    } catch (error) {
      setError(
        error.name === "TimeoutError"
          ? "The server took too long. Try again."
          : error.message,
      );
    } finally {
      setBusy("");
    }
  }

  useEffect(() => {
    if (savedReportId)
      run("Opening report…", async () => {
        setReport(await api("/reports/" + encodeURIComponent(savedReportId)));
      });
  }, []);

  function start() {
    run("Starting interview…", async () => {
      const session = await api("/interview?difficulty=" + difficulty);
      setAnswers(session.questions.map(() => ""));
      setIndex(0);
      setSession(session);
      history.replaceState(null, "", location.pathname);
    });
  }

  function submit(useAI) {
    run(
      useAI ? "Generating AI feedback…" : "Preparing reference report…",
      async () => {
        const result = await api("/reports", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ difficulty, answers, useAI }),
        });
        setReport(result);
        history.replaceState(
          null,
          "",
          "?report=" + encodeURIComponent(result._id),
        );
      },
    );
  }

  const activeQuestion = session?.questions[index];
  const answered = answers.filter((answer) => answer.trim()).length;
  const lastQuestion = index === answers.length - 1;

  return (
    <main>
      <header className="brand">
        <span aria-hidden="true">IP</span> Interview Practice
      </header>
      <section
        className="panel"
        aria-labelledby="title"
        aria-busy={Boolean(busy)}
      >
        {report ? (
          <>
            <p className="eyebrow">
              {report.mode === "ai" ? "AI feedback" : "Reference answers"}
            </p>
            <h1 id="title">Interview report</h1>
            {report.overallScore !== null && (
              <p className="score">
                {report.overallScore.toFixed(1)} <small>/ 10 average</small>
              </p>
            )}
            <p className="muted">
              Bookmark this page to revisit the report. Anyone with the URL can
              open it.
            </p>
            {report.items.map((item, i) => (
              <article key={item.topic}>
                <p className="eyebrow">
                  {item.topic}
                  {item.score !== null && " · " + item.score + "/10"}
                </p>
                <h2>
                  {i + 1}. {item.question}
                </h2>
                <p className="answer">
                  <strong>Your answer</strong>
                  <br />
                  {item.answer}
                </p>
                {item.strength && (
                  <p>
                    <strong>What you got right</strong>
                    <br />
                    {item.strength}
                  </p>
                )}
                <p>
                  <strong>How to improve</strong>
                  <br />
                  {item.improvement}
                </p>
                <p>
                  <strong>Reference answer</strong>
                  <br />
                  {item.reference}
                </p>
              </article>
            ))}
            <button
              onClick={() => {
                history.replaceState(null, "", location.pathname);
                setReport(null);
                setSession(null);
              }}
            >
              Practice again
            </button>
          </>
        ) : activeQuestion ? (
          <>
            <div className="meta">
              <p className="eyebrow">{activeQuestion.topic}</p>
              <p>
                Question {index + 1} of {answers.length}
              </p>
            </div>
            <progress
              value={answered}
              max={answers.length}
              aria-label="Questions answered"
            />
            <h1 id="title">{activeQuestion.question}</h1>
            <label htmlFor="answer">Your answer</label>
            <textarea
              id="answer"
              maxLength={1500}
              rows={7}
              value={answers[index]}
              disabled={Boolean(busy)}
              onChange={(event) =>
                setAnswers(
                  answers.map((answer, i) =>
                    i === index ? event.target.value : answer,
                  ),
                )
              }
              placeholder="Explain it as if you were speaking to an interviewer."
            />
            <p className="count">{answers[index].length} / 1500</p>
            <div className="actions">
              <button
                className="secondary"
                disabled={!index || Boolean(busy)}
                onClick={() => setIndex(index - 1)}
              >
                Back
              </button>
              {!lastQuestion ? (
                <button
                  disabled={!answers[index].trim() || Boolean(busy)}
                  onClick={() => setIndex(index + 1)}
                >
                  Next question
                </button>
              ) : (
                <>
                  <button
                    className={session.aiEnabled ? "secondary" : ""}
                    disabled={answered !== answers.length || Boolean(busy)}
                    onClick={() => submit(false)}
                  >
                    Get reference report
                  </button>
                  {session.aiEnabled && (
                    <button
                      disabled={answered !== answers.length || Boolean(busy)}
                      onClick={() => submit(true)}
                    >
                      Get AI feedback
                    </button>
                  )}
                </>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="eyebrow">Technical interview</p>
            <h1 id="title">
              Practice for your
              <br />
              first MERN interview.
            </h1>
            <p className="intro">
              Answer five questions about JavaScript, React, Node.js, Express,
              and MongoDB. Review your answers against a reference report, with
              AI scoring available when Gemini is configured.
            </p>
            <label htmlFor="difficulty">Difficulty</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              disabled={Boolean(busy)}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
            </select>
            <button className="start" onClick={start} disabled={Boolean(busy)}>
              Start interview <span aria-hidden="true">→</span>
            </button>
          </>
        )}
        {busy && (
          <p className="status" role="status">
            {busy}
          </p>
        )}
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
