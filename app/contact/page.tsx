import type { Metadata } from "next";
import { site, tel } from "@/config";
import { PageHero, Areas } from "@/components/Blocks";
import LeadForm from "@/components/LeadForm";
export const metadata: Metadata = { title: `Free Roof Inspection in ${site.city}, ${site.state}`, description: `Book a free roof inspection in ${site.city}. 24/7 emergency leak and storm repair.` };
export default function Contact() {
  return (<><PageHero title="Book Your Free Roof Inspection" sub="Tell us a little and we'll confirm a time today." />
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-2">
      <LeadForm full />
      <div>
        <div className="rounded-2xl bg-red-700 p-6 text-white"><h3 className="mb-1 !text-white">Roof Leaking Right Now?</h3><p>24/7 emergency hotline</p><a href={tel} className="text-3xl font-extrabold">{site.phoneNumber}</a></div>
        <div className="my-6 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
          <iframe title={`Map of ${site.businessName}, ${site.mapQuery}`} src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=11&output=embed`} className="aspect-[16/10] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="block bg-white p-3 text-center font-bold text-accent hover:underline">Get Directions</a>
        </div>
        <p><strong>Email:</strong> {site.email}</p><h3 className="mt-4">Areas we serve</h3><Areas />
      </div></div></section></>);
}
