import { useEffect, useState } from "react";
import { api } from "../api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => { api("/profile").then((data) => setProfile(data.profile)).catch(() => setProfile({ full_name: "", email: "" })); }, []);
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data = await api("/profile", { method: "PATCH", body: JSON.stringify(Object.fromEntries(form.entries())) });
    setProfile(data.profile); setSaved(true);
  }
  if (!profile) return <div className="p-8">Loading profile...</div>;
  return (
    <div className="mx-auto max-w-[780px] p-5 md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">Account settings</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[-0.06em]">Your profile.</h1>
      <form className="mt-7 grid gap-5 rounded-3xl border border-violet-100 bg-white p-5 md:grid-cols-2 md:p-8" onSubmit={submit}>
        <label className="text-sm font-bold">Full name<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="full_name" defaultValue={profile.full_name || ""} /></label>
        <label className="text-sm font-bold">Email<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="email" type="email" defaultValue={profile.email || ""} /></label>
        <label className="text-sm font-bold">Education<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="education" defaultValue={profile.education || ""} /></label>
        <label className="text-sm font-bold">Target role<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="target_role" defaultValue={profile.target_role || ""} /></label>
        <label className="text-sm font-bold">Experience level<select className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="experience_level" defaultValue={profile.experience_level || "Entry-level"}><option>Entry-level</option><option>Mid-level</option><option>Senior</option></select></label>
        <label className="text-sm font-bold">Graduation year<input className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3" name="graduation_year" type="number" defaultValue={profile.graduation_year || ""} /></label>
        {saved && <p className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 md:col-span-2" role="status">Profile saved.</p>}
        <button className="rounded-xl bg-violet-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 active:bg-violet-900 md:col-span-2">Save profile</button>
      </form>
    </div>
  );
}
