import React from "react";
import { ArrowRight, BadgeCheck, Calculator, Info, ListChecks, Lock, Scale, UserX } from "lucide-react";
import { FinderLink } from "./FinderLink";

export function EducationalDisclaimer() {
  return <div className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[13px] leading-5 text-sub"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><p><strong className="text-ink">Educational guidance only.</strong> FinedayFunding is not a lender and does not make credit decisions. Rates, fees, and approval are determined by lenders.</p></div>;
}

const trustItems = [
{ icon: ListChecks, value: "4 questions", label: "About 60 seconds" },
{ icon: UserX, value: "No personal details", label: "Nothing is collected" },
{ icon: Lock, value: "Credit-safe", label: "Your score is untouched" },
{ icon: Scale, value: "Not a lender", label: "Independent guidance" }];


export function TrustStrip() {
  return <section className="border-y border-line bg-white px-5 py-6" aria-label="Why use this guide"><ul className="mx-auto grid max-w-[1120px] grid-cols-2 gap-5 lg:grid-cols-4">{trustItems.map(({ icon: Icon, value, label }) => <li key={value} className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark"><Icon className="h-5 w-5" /></span><span><span className="block font-heading text-[15px] font-bold text-ink">{value}</span><span className="block text-xs text-sub">{label}</span></span></li>)}</ul></section>;
}

const steps = [
{ icon: ListChecks, title: "Answer", text: "Four quick questions." },
{ icon: BadgeCheck, title: "Compare", text: "See your best-fit option." },
{ icon: Calculator, title: "Decide", text: "Know the total cost." }];


export function HowItWorks() {
  return <section id="how-it-works" className="scroll-mt-28 bg-white px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]">
    <h2 className="text-center font-heading text-[32px] font-extrabold tracking-[-0.03em] text-ink sm:text-[38px]">Clarity in three steps.</h2>
    <ol className="mt-12 grid gap-8 sm:grid-cols-3">{steps.map(({ icon: Icon, title, text }, index) => <li key={title} className="text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark"><Icon className="h-6 w-6" /></span><p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-sub">Step {index + 1}</p><h3 className="mt-1 font-heading text-xl font-extrabold text-ink">{title}</h3><p className="mt-1 text-sm text-sub">{text}</p></li>)}</ol>
  </div></section>;
}

export function ClosingCta(_props: {label?: string;}) {
  return <section className="bg-brand px-5 py-16 text-center text-white sm:py-20"><h2 className="mx-auto max-w-2xl font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-[44px] sm:leading-tight">Borrow with confidence.</h2><p className="mx-auto mt-3 max-w-md text-[15px] leading-6 text-[#dcf5ea]">Free, private, and takes about a minute.</p><FinderLink className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-[0_10px_24px_rgba(0,0,0,0.15)] transition hover:bg-sun">Find my option <ArrowRight className="h-4 w-4" /></FinderLink></section>;
}

export function MobileStickyCta() {
  return <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur sm:hidden"><FinderLink className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,159,110,0.3)]">Find my option <ArrowRight className="h-4 w-4" /></FinderLink></div>;
}