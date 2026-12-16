import React from "react";
import { ArrowRight, BadgeCheck, Calculator, Info, ListChecks, Lock, Scale, ShieldCheck, Sun, UserX } from "lucide-react";
import { Link } from "react-router-dom";

export function EducationalDisclaimer() {
  return <div className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[13px] leading-5 text-sub"><Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" /><p><strong className="text-ink">Educational guidance only.</strong> FinedayFunding is not a lender and does not make credit decisions. Rates, fees, and approval are determined by lenders.</p></div>;
}

const trustItems = [
{ icon: ListChecks, value: "4 questions", label: "About 60 seconds" },
{ icon: UserX, value: "0 personal details", label: "Nothing is collected" },
{ icon: Lock, value: "No credit check", label: "Your score is untouched" },
{ icon: Scale, value: "Not a lender", label: "Independent & unbiased" }];


export function TrustStrip() {
  return <section className="border-y border-line bg-white px-5 py-6" aria-label="Why use this guide"><ul className="mx-auto grid max-w-[1120px] grid-cols-2 gap-5 lg:grid-cols-4">{trustItems.map(({ icon: Icon, value, label }) => <li key={value} className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-dark"><Icon className="h-5 w-5" /></span><span><span className="block font-heading text-[15px] font-bold text-ink">{value}</span><span className="block text-xs text-sub">{label}</span></span></li>)}</ul></section>;
}

const steps = [
{ icon: ListChecks, title: "Answer 4 quick questions", text: "Tell us what the cash is for, how much, how soon, and your self-reported credit range." },
{ icon: BadgeCheck, title: "See your best-fit option", text: "Get the loan type worth comparing first, with typical APRs, amounts, and safer alternatives." },
{ icon: Calculator, title: "Estimate the real cost", text: "Use the calculator to see monthly payment and total repayment before you talk to any lender." }];


export function HowItWorks({ image }: {image: string;}) {
  return <section id="how-it-works" className="bg-white px-5 py-20 sm:py-24"><div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
    <div className="relative mx-auto w-full max-w-[460px] lg:order-2"><div className="overflow-hidden rounded-[28px] bg-brand-soft p-2"><img src={image} alt="Woman calmly reviewing her budget at a kitchen table" className="aspect-[4/4.4] w-full rounded-[22px] object-cover" /></div><div className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_16px_36px_rgba(15,42,36,0.12)] sm:left-auto sm:right-[-12px] sm:w-[270px]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun/30 text-ink"><Sun className="h-5 w-5" /></span><p className="text-sm font-semibold leading-5 text-ink">Know your options before you ever share personal info.</p></div></div>
    <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">How it works</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">Clarity in three simple steps.</h2><p className="mt-4 max-w-md text-[16px] leading-7 text-sub">No forms, no sales calls, no credit pull. Just straightforward guidance so you can borrow smarter—or skip borrowing altogether.</p><ol className="mt-9 space-y-6">{steps.map(({ icon: Icon, title, text }, index) => <li key={title} className="flex gap-4"><span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink text-white"><Icon className="h-5 w-5" /><span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-sun text-[10px] font-bold text-ink">{index + 1}</span></span><div><h3 className="font-heading text-lg font-bold text-ink">{title}</h3><p className="mt-1 text-sm leading-6 text-sub">{text}</p></div></li>)}</ol><Link to="/#match" className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,159,110,0.28)] transition hover:bg-brand-dark">Start the free finder <ArrowRight className="h-4 w-4" /></Link></div>
  </div></section>;
}

export function ClosingCta({ label = "cash need" }: {label?: string;}) {
  return <section className="bg-brand px-5 py-16 text-center text-white sm:py-20"><ShieldCheck className="mx-auto h-7 w-7 text-sun" /><h2 className="mx-auto mt-4 max-w-2xl font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-[42px] sm:leading-tight">Make a confident borrowing decision today.</h2><p className="mx-auto mt-4 max-w-md text-[15px] leading-6 text-[#dcf5ea]">Answer four questions to see the option worth comparing first for your {label}. Free, private, and no credit check.</p><Link to="/#match" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-[0_10px_24px_rgba(0,0,0,0.15)] transition hover:bg-sun">Find my loan option <ArrowRight className="h-4 w-4" /></Link></section>;
}

export function MobileStickyCta() {
  return <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur sm:hidden"><Link to="/#match" className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,159,110,0.3)]">Find my loan option — free <ArrowRight className="h-4 w-4" /></Link></div>;
}