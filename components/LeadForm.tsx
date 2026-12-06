"use client";
import { useState } from "react";
import { site } from "@/config";
/* Demo only: POST to Formspree / Netlify / your CRM inside onSubmit. */
export default function LeadForm({ full = false }: { full?: boolean }) {
  const [sent, setSent] = useState(false);
  if (sent) return <div role="status" className="card font-semibold text-green-800">Thanks! We&apos;ll call you shortly to schedule your free inspection.</div>;
  return (
    <form className="card grid gap-3 text-slate-700" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <h3 className="text-2xl">Get a Free Roof Estimate</h3>
      <input className="field" name="name" placeholder="Full name" autoComplete="name" required />
      <input className="field" name="phone" type="tel" placeholder="Phone" autoComplete="tel" required />
      <input className="field" name="email" type="email" placeholder="Email" autoComplete="email" required />
      <select className="field" name="service" aria-label="Service needed" required defaultValue="">
        <option value="" disabled>Service needed…</option>
        {site.serviceOptions.map((o) => <option key={o}>{o}</option>)}
      </select>
      {full && (<>
        <input className="field" name="address" placeholder="Property address" autoComplete="street-address" />
        <input className="field" name="date" type="date" aria-label="Preferred inspection date" />
        <textarea className="field" name="msg" rows={3} placeholder="Tell us what's going on (leaks, storm date, insurance)" />
      </>)}
      <button className="btn" type="submit">Request My Free Estimate</button>
      <small>No obligation. We reply within 1 business hour.</small>
    </form>
  );
}
