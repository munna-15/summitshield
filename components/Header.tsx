"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, tel } from "@/config";
import Icon from "./Icon";
import Logo from "./Logo";
const links = [["/", "Home"], ["/services", "Services"], ["/projects", "Projects"], ["/about", "About"], ["/contact", "Contact"]];
export default function Header() {
  const path = usePathname(), [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-brand px-3 py-2 text-center text-sm font-semibold text-white">
        <span className="text-orange-400">24/7 Emergency Storm Damage &amp; Leak Repair</span> | Free Roof Inspections in {site.city}, {site.state}!
      </div>
      <header className="sticky top-0 z-50 bg-white shadow">
        <div className="wrap flex h-[76px] items-center gap-4">
          <Link href="/" className="mr-auto" aria-label={site.businessName}>
            <Logo />
          </Link>
          <nav aria-label="Main" className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[76px] flex-col gap-3 bg-white p-5 shadow-lg md:static md:flex md:flex-row md:p-0 md:shadow-none`}>
            {links.map(([h, t]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} aria-current={path === h ? "page" : undefined}
                className={`border-b-2 py-1 font-semibold transition hover:text-accent ${path === h ? "border-accent text-accent" : "border-transparent"}`}>{t}</Link>
            ))}
          </nav>
          <a href={tel} className="btn btn-o hidden lg:inline-flex"><Icon name="phone" className="h-4 w-4" />Call {site.phoneNumber}</a>
          <Link href="/contact" className="btn hidden md:inline-flex">Free Roof Inspection</Link>
          <button className="md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "x" : "menu"} /></button>
        </div>
      </header>
    </>
  );
}
