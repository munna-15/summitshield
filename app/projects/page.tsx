import type { Metadata } from "next";
import { site } from "@/config";
import { PageHero, CtaBand } from "@/components/Blocks";
import ProjectGrid from "@/components/ProjectGrid";
export const metadata: Metadata = { title: "Roofing Projects & Before/After Gallery", description: `Recent roof replacements and storm restorations in ${site.city}, ${site.state}.` };
export default function Projects() {
  return (<><PageHero title="Recent Projects" sub={`Real transformations from across ${site.city}.`} /><section className="sec"><div className="wrap"><ProjectGrid filters /></div></section><CtaBand /></>);
}
