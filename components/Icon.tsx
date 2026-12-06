import { Home, Zap, CloudLightning, Building2, Droplet, ScanSearch, DollarSign, ShieldCheck, Check, Heart, Star, Phone, Menu, X, type LucideProps } from "lucide-react";
const map = { home: Home, zap: Zap, cloud: CloudLightning, building: Building2, droplet: Droplet, scan: ScanSearch, dollar: DollarSign, shield: ShieldCheck, check: Check, heart: Heart, star: Star, phone: Phone, menu: Menu, x: X };
export type IconName = keyof typeof map;
export default function Icon({ name, ...p }: { name: string } & LucideProps) {
  const C = map[name as IconName] ?? ShieldCheck;
  return <C aria-hidden="true" {...p} />;
}
