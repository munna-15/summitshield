import Link from "next/link";
import { site, images, tel } from "@/config";
import Img from "./Img";
import Icon from "./Icon";
export const ServiceGrid = ({ full = false }: { full?: boolean }) => (
  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {site.services.map((s, i) => (
      <article key={s.title} className="card overflow-hidden !p-0"><Img src={images.services[i]} alt={`${s.title} in ${site.city}, ${site.state}`} className="aspect-[4/3]" /><div className="p-6"><Icon name={s.icon} className="mb-3 h-8 w-8 text-accent" /><h3 className="mb-1 text-xl">{s.title}</h3><p>{s.text}</p>
        {full && <ul className="mt-3 space-y-1 text-sm">{s.points.map((p) => <li key={p} className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-accent" />{p}</li>)}</ul>}</div>
      </article>))}
  </div>
);
export const Pillars = () => (
  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {site.pillars.map((p) => <div key={p.title} className="card"><Icon name={p.icon} className="mb-3 h-9 w-9 text-accent" /><h3 className="mb-1 text-lg">{p.title}</h3><p>{p.text}</p></div>)}
  </div>
);
export const Reviews = () => (
  <div className="mt-8 grid gap-6 text-slate-700 md:grid-cols-3">
    {site.reviews.map((r) => (
      <div key={r.name} className="card"><div className="mb-2 flex text-amber-500">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="h-5 w-5 fill-current" />)}</div>
        <p>“{r.text}”</p><p className="mt-3"><strong>{r.name}</strong>, {r.loc}</p></div>))}
  </div>
);
export const Faq = () => (
  <div className="mt-4 space-y-3">{site.faqs.map((f) => (
    <details key={f.q} className="rounded-xl bg-white p-4 shadow"><summary className="cursor-pointer font-bold text-brand">{f.q}</summary><p className="mt-2">{f.a}</p></details>))}</div>
);
export const Areas = () => (
  <div className="mt-4 flex flex-wrap gap-2">{site.serviceAreas.map((a) => <span key={a} className="rounded-full bg-slate-200 px-4 py-1.5 font-semibold">{a}, {site.state}</span>)}</div>
);
export const CtaLink = ({ href, children, o = false }: { href: string; children: React.ReactNode; o?: boolean }) => (
  <Link href={href} className={`btn ${o ? "btn-o" : ""}`}>{children}</Link>
);

export const SectionHead = ({ title, sub, light = false }: { title: string; sub?: string; light?: boolean }) => (
  <div className="mb-10 max-w-2xl"><span className="mb-4 block h-1 w-14 rounded bg-accent" />
    <h2 className={`text-4xl md:text-5xl ${light ? "!text-white" : ""}`}>{title}</h2>{sub && <p className="mt-3 text-lg">{sub}</p>}</div>
);
export const PageHero = ({ title, sub }: { title: string; sub: string }) => (
  <div className="border-b-4 border-accent bg-gradient-to-br from-brand to-slate-900 py-16 text-slate-300 md:py-20"><div className="wrap">
    <h1 className="mb-3 text-5xl !text-white md:text-6xl">{title}</h1><p className="max-w-2xl text-lg">{sub}</p></div></div>
);
export const Stats = () => (
  <div className="wrap relative z-10 -mt-12"><div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-slate-200 shadow-2xl md:grid-cols-4">
    {[[site.yearsInBusiness, "Years in business"], [`${site.rating}/5`, `${site.reviewCount} Google reviews`], ["Lifetime", "Workmanship warranty"], ["24/7", "Emergency response"]].map(([n, l]) => (
      <div key={l} className="bg-white p-6 text-center"><div className="font-head text-4xl font-extrabold text-accent md:text-5xl">{n}</div><div className="text-sm font-semibold text-slate-500">{l}</div></div>))}
  </div></div>
);
const steps = [["Free Inspection", "A drone and roof-level inspection with photo documentation. No cost, no obligation."], ["Estimate & Insurance", "A written line-item quote. We meet your adjuster and handle claim paperwork."], ["Install & Clean-up", "Expert crew, daily updates, and a magnet sweep of your whole property."]];
export const Process = () => (
  <div className="grid gap-6 md:grid-cols-3">{steps.map(([t, d], i) => (
    <div key={t} className="relative rounded-xl border border-slate-200 bg-white p-7"><span className="absolute -top-5 left-6 grid h-10 w-10 place-items-center rounded-full bg-accent font-head text-xl font-extrabold text-white shadow-lg">{i + 1}</span>
      <h3 className="mb-2 mt-3 text-2xl">{t}</h3><p>{d}</p></div>))}</div>
);
export const CtaBand = () => (
  <section className="on-dark bg-gradient-to-r from-accent to-orange-700 py-14 text-white"><div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
    <div><h2 className="!text-white text-4xl md:text-5xl">Ready for a roof you never worry about?</h2><p className="mt-2 text-orange-50">Free inspection. Written quote. Insurance help included.</p></div>
    <div className="flex flex-wrap gap-3"><Link href="/contact" className="btn !border-white !bg-white !text-accent">Book Free Inspection</Link><a href={tel} className="btn btn-o !border-white !text-white">Call {site.phoneNumber}</a></div></div></section>
);
