import Link from "next/link";
import { site, tel } from "@/config";
import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="bg-slate-950 pb-28 pt-16 text-sm text-slate-400 md:pb-8">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2"><Logo light /><p className="mt-4 max-w-sm">{site.tagline}. Licensed, insured and warranty-backed, with free inspections and insurance claim help.</p><p className="mt-2 font-semibold text-slate-300">License #{site.licenseNumber}</p></div>
          <div><h3 className="mb-3 text-xl !text-white">Company</h3><ul className="space-y-2">{[["/services", "Services"], ["/projects", "Projects"], ["/about", "About Us"], ["/contact", "Free Inspection"]].map(([h, t]) => <li key={h}><Link href={h} className="hover:text-white">{t}</Link></li>)}</ul></div>
          <div><h3 className="mb-3 text-xl !text-white">Contact</h3><p><a href={tel} className="text-lg font-bold text-white">{site.phoneNumber}</a><br /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a><br />{site.city}, {site.state}</p></div>
        </div>
        <p className="mt-10 border-t border-slate-800 pt-6">Serving {site.serviceAreas.join(", ")}. © {new Date().getFullYear()} {site.businessName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
