import { useState } from "react";
import { Link, NavLink, Navigate, useNavigate } from "react-router-dom";
import { getAccessToken } from "../api";

export function Protected({ children }) {
  const token = getAccessToken();
  return token ? <Shell>{children}</Shell> : <Navigate to="/login" replace />;
}

function Shell({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("interviewai_token");
    navigate("/login");
  };
  const nav = [
    ["/dashboard", "Dashboard"],
    ["/interview/setup", "New interview"],
    ["/history", "History"],
    ["/profile", "Profile"],
  ];
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className={`fixed inset-y-0 left-0 z-40 w-[248px] border-r border-violet-100 bg-white px-5 py-6 transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Link className="mb-9 block px-2 font-display text-2xl font-extrabold tracking-[-0.08em]" to="/">interview<span className="text-violet-700">AI</span>.</Link>
        <nav id="app-navigation" className="space-y-1">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `block rounded-xl px-3 py-3 text-sm font-semibold transition-colors duration-150 ${isActive ? "bg-violet-100 text-violet-800 ring-1 ring-inset ring-violet-200" : "text-slate-600 hover:bg-slate-100"}`}>{label}</NavLink>
          ))}
        </nav>
        <button className="absolute bottom-6 left-5 right-5 rounded-xl border border-slate-200 px-3 py-3 text-sm font-bold text-slate-600" onClick={logout}>Sign out</button>
      </aside>
      {open && <button className="fixed inset-0 z-30 bg-slate-950/20 md:hidden" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div className="md:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-violet-100 bg-white/90 px-5 backdrop-blur md:px-8">
          <button aria-controls="app-navigation" aria-expanded={open} aria-label="Open navigation menu" className="rounded-lg border border-violet-100 px-3 py-2 transition-colors hover:border-violet-300 hover:bg-violet-50 md:hidden" onClick={() => setOpen(true)}>Menu</button>
          <span className="text-sm font-semibold text-slate-500">Practice workspace</span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
