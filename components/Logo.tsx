import { site } from "@/config";
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <path d="M24 2l18 6.5v13.5c0 11.5-8 20-18 24C14 42 6 33.5 6 22V8.5z" fill={light ? "#fff" : "var(--primary)"} />
        <path d="M12 26l12-10 12 10" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 33l7-6 7 6" fill="none" stroke={light ? "var(--primary)" : "#fff"} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className={`block font-head text-2xl font-extrabold tracking-tight ${light ? "text-white" : "text-brand"}`}>{site.businessName}</span>
        <span className={`mt-1 block text-[11px] font-semibold tracking-wide ${light ? "text-slate-400" : "text-slate-500"}`}>Roofing Contractor · {site.city}, {site.state}</span>
      </span>
    </span>
  );
}
