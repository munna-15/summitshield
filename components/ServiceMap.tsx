import { site } from "@/config";
const W = 600, H = 450, PAD = 80;
export default function ServiceMap() {
  const pts = site.serviceAreas.flatMap((n) => { const c = site.mapCoords[n]; return c ? [{ n, lat: c[0], lng: c[1] }] : []; });
  if (!pts.length) return null;
  const lats = pts.map((p) => p.lat), lngs = pts.map((p) => p.lng);
  const minLng = Math.min(...lngs), maxLat = Math.max(...lats);
  const k = Math.cos((((Math.min(...lats) + maxLat) / 2) * Math.PI) / 180);
  const dLat = maxLat - Math.min(...lats) || 1, dLng = (Math.max(...lngs) - minLng) * k || 1;
  const s = Math.min((W - 2 * PAD) / dLng, (H - 2 * PAD) / dLat), ox = (W - dLng * s) / 2, oy = (H - dLat * s) / 2;
  const pos = pts.map((p) => ({ ...p, x: ox + (p.lng - minLng) * k * s, y: oy + (maxLat - p.lat) * s }));
  const hub = pos.find((p) => p.n === site.city) ?? pos[0];
  const txt = { fill: "#fff", stroke: "#020617", strokeWidth: 4, paintOrder: "stroke" as const, fontSize: 15, fontWeight: 600 };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Map of ${site.businessName} service areas around ${site.city}`} className="h-full w-full">
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.6" fill="#94a3b8" /></pattern>
        <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx={hub.x} cy={hub.y} r="330"><stop offset=".25" stopColor="#fff" /><stop offset="1" stopColor="#000" /></radialGradient>
        <mask id="m"><rect width={W} height={H} fill="url(#fade)" /></mask>
        <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx={hub.x} cy={hub.y} r="200"><stop stopColor="var(--accent)" stopOpacity=".28" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dots)" mask="url(#m)" opacity=".55" />
      <circle cx={hub.x} cy={hub.y} r="200" fill="url(#glow)" />
      <circle cx={hub.x} cy={hub.y} r="115" fill="none" stroke="var(--accent)" strokeOpacity=".4" strokeDasharray="4 6" />
      <circle cx={hub.x} cy={hub.y} r="195" fill="none" stroke="var(--accent)" strokeOpacity=".2" strokeDasharray="4 8" />
      {pos.filter((p) => p !== hub).map((p) => (<g key={p.n}>
        <line x1={hub.x} y1={hub.y} x2={p.x} y2={p.y} stroke="var(--accent)" strokeOpacity=".55" strokeDasharray="3 5" />
        <circle cx={p.x} cy={p.y} r="15" fill="var(--accent)" opacity=".18" />
        <circle cx={p.x} cy={p.y} r="5.5" fill="#fff" stroke="var(--accent)" strokeWidth="2.5" />
        <text x={p.x + (p.x < hub.x ? -14 : 14)} y={p.y + 5} textAnchor={p.x < hub.x ? "end" : "start"} {...txt}>{p.n}</text></g>))}
      <circle cx={hub.x} cy={hub.y} r="12" fill="var(--accent)" className="animate-ping motion-reduce:animate-none" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <g transform={`translate(${hub.x} ${hub.y})`}>
        <path d="M0 0C-9-12-16-19-16-28a16 16 0 1 1 32 0C16-19 9-12 0 0Z" fill="var(--accent)" stroke="#fff" strokeWidth="2.5" /><circle cy="-28" r="6" fill="#fff" />
        <text y="26" textAnchor="middle" {...txt} fontSize={16} fontWeight={800}>{hub.n} HQ</text></g>
    </svg>
  );
}
