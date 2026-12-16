import React from "react";
import { ArrowRight, Calculator, CalendarRange, Check, Lock, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { FinderLink } from "./FinderLink";
import { LoanMatchGuide } from "./LoanMatchGuide";

const finderPoints = ["4 quick questions, about 60 seconds", "Typical APRs and total cost explained", "No application, no credit check"];

export function HeroCtaCard() {
  return <aside className="rounded-[24px] bg-ink p-6 text-white shadow-[0_20px_50px_rgba(15,42,36,0.18)] sm:p-7" aria-label="Free loan option finder">
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7fdcb5]"><Lock className="h-3 w-3" />Free · Private</span>
    <h2 className="mt-4 font-heading text-2xl font-extrabold leading-tight tracking-[-0.02em]">Comparing cash loan options?</h2>
    <ul className="mt-4 space-y-2">{finderPoints.map((point) => <li key={point} className="flex gap-2 text-sm text-[#c4d6cf]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7fdcb5]" />{point}</li>)}</ul>
    <FinderLink className="mt-6 flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-dark">Find my loan option <ArrowRight className="h-4 w-4" /></FinderLink>
  </aside>;
}

type FinderSectionProps = {eyebrow?: string;title?: string;description?: string;};

export function FinderSection({ eyebrow = "Free loan option finder", title = "Find the option worth comparing first.", description = "Answer four quick questions to see which cash loan type—or safer alternative—fits your situation, with typical rates explained." }: FinderSectionProps) {
  return <section className="bg-mist px-5 py-20 sm:py-24"><div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
    <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">{eyebrow}</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">{title}</h2><p className="mt-4 max-w-md text-[16px] leading-7 text-sub">{description}</p><ul className="mt-6 space-y-2.5">{finderPoints.map((point) => <li key={point} className="flex items-start gap-2.5 text-[15px] font-medium text-ink"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{point}</li>)}</ul></div>
    <div className="mx-auto w-full max-w-[520px]"><LoanMatchGuide /></div>
  </div></section>;
}

const guideLinks = [
{ to: "/emergency-cash", icon: Zap, title: "Emergency cash", text: "Car repairs, medical bills, rent gaps—fast options that won't trap you in fees.", cta: "See emergency options" },
{ to: "/planned-expenses", icon: CalendarRange, title: "Planned expenses", text: "Consolidation, home projects, moving—lock in the lowest total cost.", cta: "See planned options" },
{ to: "/#calculator", icon: Calculator, title: "Repayment calculator", text: "Estimate your monthly payment and total repayment before you borrow.", cta: "Estimate a payment" }];


export function GuideLinksSection({ exclude }: {exclude?: string;}) {
  const links = guideLinks.filter((link) => link.to !== exclude);
  return <section className="bg-white px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]">
    <div className="max-w-[620px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Keep exploring</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">Free guides for your next step.</h2></div>
    <div className={`mt-10 grid gap-4 ${links.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>{links.map(({ to, icon: Icon, title, text, cta }) => <Link key={to} to={to} className="group flex flex-col rounded-[20px] border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-line hover:shadow-[0_14px_32px_rgba(15,42,36,0.08)]"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand-dark"><Icon className="h-5 w-5" /></span><h3 className="mt-6 font-heading text-xl font-extrabold text-ink">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-sub">{text}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-dark">{cta}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>)}</div>
  </div></section>;
}

type InlineCtaBannerProps = {title: string;text: string;cta?: string;};

export function InlineCtaBanner({ title, text, cta = "Find my loan option" }: InlineCtaBannerProps) {
  return <div className="flex flex-col gap-5 rounded-[20px] border border-brand-line bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
    <div className="max-w-xl"><p className="font-heading text-xl font-extrabold text-ink">{title}</p><p className="mt-1.5 text-sm leading-6 text-sub">{text}</p></div>
    <FinderLink className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,159,110,0.25)] transition hover:bg-brand-dark">{cta}<ArrowRight className="h-4 w-4" /></FinderLink>
  </div>;
}