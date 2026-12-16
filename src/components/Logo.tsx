import React from "react";
import { Sun } from "lucide-react";
import { Link } from "react-router-dom";

type LogoProps = {inverted?: boolean;};

export function Logo({ inverted = false }: LogoProps) {
  return <Link to="/" className="group flex shrink-0 items-center gap-2.5" aria-label="FinedayFunding home">
    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sun transition-transform group-hover:rotate-12"><Sun className="h-5 w-5" strokeWidth={2.4} /></span>
    <span className={`font-heading text-[21px] font-extrabold tracking-[-0.03em] ${inverted ? "text-white" : "text-ink"}`}>Fineday<span className={inverted ? "text-[#7fdcb5]" : "text-brand"}>Funding</span></span>
  </Link>;
}