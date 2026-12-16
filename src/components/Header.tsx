import React, { useRef } from "react";
import { ArrowRight, Lock, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { FinderLink } from "./FinderLink";
import { Logo } from "./Logo";

const primaryLinks = [
{ label: "How it works", to: "/#how-it-works" },
{ label: "Loan options", to: "/#loan-options" },
{ label: "Calculator", to: "/#calculator" },
{ label: "Emergency cash", to: "/emergency-cash" },
{ label: "Planned expenses", to: "/planned-expenses" },
{ label: "FAQ", to: "/#questions" }];


export function Header() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => menuRef.current?.removeAttribute("open");

  return <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
    <div className="bg-ink px-5 py-2 text-center text-[11px] font-medium text-[#cfe9dd] sm:text-xs"><Lock className="mr-1.5 inline h-3 w-3 -translate-y-px" />Independent guide · Not a lender</div>
    <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
      <Logo />
      <nav className="hidden items-center gap-6 whitespace-nowrap text-[13px] font-semibold text-sub lg:flex" aria-label="Primary navigation">{primaryLinks.map((link) => <Link key={link.to} className="transition hover:text-brand-dark" to={link.to}>{link.label}</Link>)}</nav>
      <FinderLink className="hidden shrink-0 items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-[0_6px_16px_rgba(14,159,110,0.3)] transition hover:bg-brand-dark sm:inline-flex">Find my option <ArrowRight className="h-4 w-4" /></FinderLink>
      <details ref={menuRef} className="group relative lg:hidden">
        <summary className="flex cursor-pointer list-none rounded-lg p-2 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden" aria-label="Toggle navigation menu"><Menu className="h-5 w-5 group-open:hidden" /><X className="hidden h-5 w-5 group-open:block" /></summary>
        <div className="absolute right-0 top-12 w-[min(88vw,22rem)] rounded-2xl border border-line bg-white p-5 shadow-[0_18px_45px_rgba(15,42,36,0.16)]">
          <p className="text-sm leading-5 text-sub">Independent education about cash loans, costs, and safer alternatives.</p>
          <nav className="mt-3 flex flex-col" aria-label="Mobile navigation">{primaryLinks.map((link) => <Link key={link.to} to={link.to} onClick={closeMenu} className="border-b border-line py-3.5 text-sm font-semibold text-ink">{link.label}</Link>)}</nav>
          <FinderLink onClick={closeMenu} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-bold text-white">Find my option <ArrowRight className="h-4 w-4" /></FinderLink>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm font-semibold text-sub"><Link to="/about" onClick={closeMenu}>About</Link><Link to="/contact" onClick={closeMenu}>Contact</Link><Link to="/privacy" onClick={closeMenu}>Privacy</Link><Link to="/terms" onClick={closeMenu}>Terms</Link></div>
        </div>
      </details>
    </div>
  </header>;
}