import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    const form = new FormData(event.currentTarget);
    try {
      const body = { email: form.get("email"), password: form.get("password"), fullName: form.get("fullName") };
      const data = await api(`/auth/${mode}`, { method: "POST", body: JSON.stringify(body) });
      if (mode === "register" && data.requiresEmailConfirmation) {
        localStorage.removeItem("interviewai_token");
        setMode("login");
        setNotice("Account created. Check your email to confirm it, then sign in.");
        return;
      }
      if (!data.accessToken) {
        localStorage.removeItem("interviewai_token");
        throw new Error("No access token was returned. Please sign in again.");
      }
      localStorage.setItem("interviewai_token", data.accessToken);
      navigate("/dashboard");
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,#ede9fe,transparent_38%),#f8fafc] px-4 py-10">
      <section className="w-full max-w-[420px] rounded-3xl border border-violet-100 bg-white p-7 shadow-xl">
        <Link className="font-display text-2xl font-extrabold tracking-[-0.08em]" to="/">interview<span className="text-violet-700">AI</span>.</Link>
        <h1 className="mt-8 font-display text-3xl font-extrabold tracking-[-0.05em]">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-2 text-sm text-slate-500">{mode === "login" ? "Continue your interview practice." : "Start your role-specific preparation."}</p>
        <form className="mt-7 space-y-4" onSubmit={submit}>
          {mode === "register" && <label className="block text-sm font-bold">Full name<input autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="fullName" required /></label>}
          <label className="block text-sm font-bold">Email address<input autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="email" type="email" required /></label>
          <label className="block text-sm font-bold">Password<input autoComplete={mode === "login" ? "current-password" : "new-password"} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="password" type="password" minLength={8} required /></label>
          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">{error}</p>}
          {notice && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700" role="status">{notice}</p>}
          <button className="w-full rounded-xl bg-violet-700 px-4 py-3 font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 active:bg-violet-900 disabled:opacity-60" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button>
        </form>
        <button className="mt-5 w-full rounded-lg py-2 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-900 hover:underline hover:underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); setNotice(""); }}>{mode === "login" ? "New here? Create an account" : "Already have an account? Sign in"}</button>
      </section>
    </main>
  );
}
