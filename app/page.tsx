import Link from "next/link";
import { site, images, tel } from "@/config";
import Icon from "@/components/Icon";
import Img from "@/components/Img";
import LeadForm from "@/components/LeadForm";
import ServiceMap from "@/components/ServiceMap";
import ProjectGrid from "@/components/ProjectGrid";
import { ServiceGrid, Pillars, Reviews, Faq, Areas, CtaLink, SectionHead, Stats, Process, CtaBand } from "@/components/Blocks";
export default function Home() {
  return (<>
    <section className="on-dark relative bg-slate-900 pb-24 pt-14 text-slate-200 md:pb-28 md:pt-20">
      <Img src={images.hero} alt={`New roof on a home in ${site.city}, ${site.state}`} priority sizes="100vw" className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/80 to-slate-900/40" />
      <div className="wrap relative grid items-center gap-10 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <h1 className="mb-5 text-5xl !text-white md:text-7xl">Protect Your Home With {site.city}&apos;s Top-Rated Roofing Experts</h1>
          <p className="max-w-xl text-lg md:text-xl">Durable, code-compliant roofs built to last decades, with full insurance claim assistance from first inspection to final check.</p>
          <div className="mt-7 grid max-w-xl gap-2 sm:grid-cols-2">{site.badges.map((b) => (
            <span key={b} className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 font-semibold ring-1 ring-white/15 backdrop-blur"><Icon name="check" className="h-5 w-5 text-orange-400" />{b}</span>))}</div>
        </div>
        <div className="rounded-xl border-t-4 border-accent shadow-2xl"><LeadForm /></div>
      </div>
    </section>
    <Stats />
    <section className="sec"><div className="wrap">
      <div className="grid items-center gap-8 rounded-2xl border-l-8 border-accent bg-orange-50 p-8 md:grid-cols-[1fr_auto] md:p-10">
        <div className="max-w-2xl"><h2 className="mb-3 text-3xl md:text-4xl">Storm or Hail Damage? We Work Directly With Your Insurance Company.</h2>
          <p>We document the damage, meet your adjuster on the roof, and handle the paperwork so you don&apos;t have to.</p></div>
        <CtaLink href="/contact">Start Your Claim Inspection</CtaLink></div></div></section>
    <section className="pb-16 md:pb-24"><div className="wrap"><SectionHead title={`Roofing Services in ${site.city}`} sub="Everything your roof needs, from one licensed crew." /><ServiceGrid /></div></section>
    <section className="sec bg-white"><div className="wrap"><SectionHead title="How It Works" sub="Three simple steps from first call to finished roof." /><div className="pt-4"><Process /></div></div></section>
    <section className="sec"><div className="wrap"><SectionHead title="Recent Roof Transformations" /><ProjectGrid limit={2} /><div className="mt-10"><CtaLink href="/projects" o>See All Projects</CtaLink></div></div></section>
    <section className="sec bg-white"><div className="wrap"><SectionHead title={`Why Choose ${site.businessName}`} /><Pillars /></div></section>
    <section className="sec bg-brand"><div className="wrap">
      <SectionHead light title={`${site.rating}/5 From ${site.reviewCount} Google Reviews`} sub="Punctual crews, spotless cleanup and real insurance help." />
      <div className="text-slate-700"><Reviews /></div></div></section>
    <section className="on-dark sec relative overflow-hidden bg-slate-950 text-slate-300">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <SectionHead light title={`Proudly Serving ${site.city} & Surrounding Cities`} sub="Local crews based nearby means faster inspections, quicker emergency response and neighbors who know your weather." />
          <ul className="mb-8 grid gap-3 sm:grid-cols-2">{site.serviceAreas.map((a) => (
            <li key={a} className="flex items-center gap-2 font-semibold text-white"><span className="grid h-6 w-6 place-items-center rounded-full bg-accent"><Icon name="check" className="h-4 w-4" /></span>{a}, {site.state}</li>))}</ul>
          <div className="flex flex-wrap gap-3"><a href={tel} className="btn"><Icon name="phone" className="h-4 w-4" />Call {site.phoneNumber}</a><Link href="/contact" className="btn btn-o">Check My Address</Link></div>
          <p className="mt-4 text-sm text-slate-400">Don&apos;t see your city? Call us. We often travel beyond these areas.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl shadow-black/50 ring-1 ring-accent/20"><ServiceMap /></div>
      </div></section>
    <section className="sec"><div className="wrap max-w-3xl"><SectionHead title="Frequently Asked Questions" /><Faq /></div></section>
    <CtaBand />
  </>);
}
