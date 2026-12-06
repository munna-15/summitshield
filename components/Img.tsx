"use client";
import Image from "next/image";
import { useState } from "react";
/** Optimised image with a graceful placeholder if the file is missing. Parent size comes from className (e.g. aspect-[4/3]). */
export default function Img({ src, alt, sizes = "(min-width:1024px) 33vw, 100vw", priority = false, className = "" }:
  { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-gradient-to-br from-slate-600 to-slate-800 ${className}`}>
      {bad ? <span className="absolute inset-0 grid place-items-center p-2 text-center text-sm font-bold text-white">{alt}</span>
        : <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" onError={() => setBad(true)} />}
    </div>
  );
}
