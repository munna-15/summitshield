"use client";
import { useState } from "react";
import { site, images } from "@/config";
import Img from "./Img";
export default function ProjectGrid({ limit, filters = false }: { limit?: number; filters?: boolean }) {
  const [f, setF] = useState("All");
  const cats = ["All", ...Array.from(new Set(site.projects.map((p) => p.cat)))];
  const list = site.projects.map((p, i) => ({ ...p, i })).filter((p) => f === "All" || p.cat === f).slice(0, limit);
  return (
    <div>
      {filters && <div className="mb-8 flex flex-wrap gap-2">{cats.map((c) => (
        <button key={c} onClick={() => setF(c)} aria-pressed={f === c} className={`btn btn-o !px-4 !py-2 ${f === c ? "!border-accent !bg-accent !text-white" : ""}`}>{c}</button>))}</div>}
      <div className="grid gap-8 lg:grid-cols-2">
        {list.map((p) => (
          <article key={p.title} className="card overflow-hidden !p-0">
            <div className="grid grid-cols-2 gap-0.5 bg-white">
              {(["Before", "After"] as const).map((l, k) => (
                <div key={l} className="relative">
                  <Img src={images.projects[p.i][k]} alt={`${l}: ${p.title} in ${p.loc}, ${site.state}`} sizes="(min-width:1024px) 25vw, 50vw" className="aspect-[4/5]" />
                  <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${k ? "bg-accent" : "bg-slate-900/80"}`}>{l}</span>
                </div>))}
            </div>
            <div className="p-6"><span className="rounded-full bg-orange-50 px-3 py-0.5 text-xs font-bold text-orange-700">{p.cat}</span>
              <h3 className="mt-2 text-xl">{p.title}</h3><p>{p.loc}, {site.state}</p></div>
          </article>))}
      </div>
    </div>
  );
}
