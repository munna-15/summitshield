import Link from "next/link";
import { tel } from "@/config";
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 bg-white p-2 shadow-[0_-2px_12px_rgba(0,0,0,.2)] md:hidden">
      <a href={tel} className="btn btn-o">Tap to Call</a>
      <Link href="/contact" className="btn">Free Estimate</Link>
    </div>
  );
}
