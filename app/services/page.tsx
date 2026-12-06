import type { Metadata } from "next";
import { site } from "@/config";
import { PageHero, ServiceGrid, CtaLink } from "@/components/Blocks";
export const metadata: Metadata = { title: `Roofing Services in ${site.city}, ${site.state}`, description: `Roof replacement, repair, storm restoration, commercial roofing and gutters in ${site.city}.` };
export default function Services() {
  return (<><PageHero title="Our Roofing Services" sub={`Licensed, insured, warranty-backed work in ${site.city} and nearby cities.`} />
    <section className="sec"><div className="wrap"><ServiceGrid full /></div></section>
    <section className="sec bg-brand text-center text-slate-300"><div className="wrap"><h2 className="mb-2 !text-white">Not sure what you need?</h2><p className="mb-5">Book a free drone inspection and get a written report.</p><CtaLink href="/contact">Free Roof Inspection</CtaLink></div></section></>);
}
