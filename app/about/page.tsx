import type { Metadata } from "next";
import { site, images } from "@/config";
import Img from "@/components/Img";
import { PageHero, CtaBand } from "@/components/Blocks";
export const metadata: Metadata = { title: `About Us | ${site.yearsInBusiness} Years Roofing ${site.city}`, description: `Family-owned, licensed roofing contractor serving ${site.city}, ${site.state}.` };
const certs = [["Licensed & Insured", `License #${site.licenseNumber}. Full liability and workers' comp coverage.`], ["GAF Certified", "Factory-trained installers eligible for enhanced warranties."], ["Safety First", "Fall protection, daily toolbox talks and tidy job sites."]];
export default function About() {
  return (<><PageHero title={`About ${site.businessName}`} sub={`${site.yearsInBusiness} years of honest roofing in ${site.city}.`} />
    <section className="sec"><div className="wrap grid items-center gap-10 md:grid-cols-2">
      <div><h2 className="mb-3 text-3xl">Our Story</h2><p>We started with one truck and a simple promise: treat every roof like our own family&apos;s. Today we are one of {site.city}&apos;s most trusted roofers, and we still answer our own phones. Replace this text with your client&apos;s story.</p></div>
      <Img src={images.crew} alt={`${site.businessName} roofing crew in ${site.city}`} className="aspect-[4/3] rounded-2xl shadow-xl" /></div></section>
    <section className="sec bg-white"><div className="wrap"><h2 className="text-3xl">Safety Standards &amp; Certifications</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{certs.map(([t, d]) => <div key={t} className="card"><h3 className="mb-1 text-lg">{t}</h3><p>{d}</p></div>)}</div></div></section>
    <section className="sec"><div className="wrap"><h2 className="text-3xl">Meet the Team</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">{site.team.map((m, i) => <div key={m.name} className="card overflow-hidden !p-0"><Img src={images.team[i]} alt={`${m.name}, ${m.role}`} sizes="(min-width:640px) 33vw, 100vw" className="aspect-square" /><div className="p-6"><h3 className="text-lg">{m.name}</h3><p>{m.role}</p></div></div>)}</div></div></section><CtaBand /></>);
}
