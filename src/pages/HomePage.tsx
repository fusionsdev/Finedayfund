import React from "react";
import { ArrowRight, Check, Star, Zap, CalendarRange } from "lucide-react";
import { Link } from "react-router-dom";
import { LoanEstimateProvider } from "../contexts/LoanEstimateContext";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { LoanMatchGuide } from "../components/LoanMatchGuide";
import { LoanOptionsOverview } from "../components/LoanOptionsOverview";
import { QuestionsLibrary } from "../components/QuestionsLibrary";
import { RepaymentCalculator } from "../components/RepaymentCalculator";
import { ClosingCta, EducationalDisclaimer, HowItWorks, MobileStickyCta, TrustStrip } from "../components/SharedSections";

const heroImage = "/6dd59ef9-3f02-42dc-8581-1b103f4cf77c.jpg";
const heroPoints = ["Compare personal loans, credit unions & safer alternatives", "See typical APRs and total cost upfront", "No application, no personal info, no credit check"];

export function HomePage() {
  return <LoanEstimateProvider><div className="min-h-screen w-full bg-background font-sans text-ink"><Header /><main id="top">
    <section className="relative overflow-hidden bg-mist px-5 pb-16 pt-10 lg:px-8 lg:pb-20 lg:pt-14">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-brand-soft" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-3 py-1.5 text-xs font-bold text-brand-dark"><Star className="h-3.5 w-3.5 fill-sun text-sun" />Independent cash loan guide · 100% free</p>
          <h1 className="mt-5 max-w-[620px] font-heading text-[40px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[56px]">Need cash fast? Find your best loan option in <span className="relative whitespace-nowrap text-brand">60 seconds<span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-sun/50" aria-hidden="true" /></span>.</h1>
          <p className="mt-5 max-w-[560px] text-[17px] leading-7 text-sub">Answer four quick questions and see which cash loan type—or safer alternative—fits your situation, with typical rates and costs explained in plain English.</p>
          <ul className="mt-6 space-y-2.5">{heroPoints.map((point) => <li key={point} className="flex items-start gap-2.5 text-[15px] font-medium text-ink"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white"><Check className="h-3 w-3" strokeWidth={3} /></span>{point}</li>)}</ul>
          <div className="mt-7 hidden flex-wrap gap-3 lg:flex"><a href="#calculator" className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-3 text-sm font-bold text-ink transition hover:bg-ink hover:text-white">Estimate a payment</a><a href="#loan-options" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-bold text-brand-dark hover:underline">Compare loan types <ArrowRight className="h-4 w-4" /></a></div>
          <div className="mt-7 max-w-[560px]"><EducationalDisclaimer /></div>
        </div>
        <div className="mx-auto w-full max-w-[520px]"><LoanMatchGuide /></div>
      </div>
    </section>
    <TrustStrip />
    <HowItWorks image={heroImage} />
    <LoanOptionsOverview />
    <section className="bg-ink px-5 py-20 text-white sm:py-24"><div className="mx-auto max-w-[1120px]"><div className="max-w-[620px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7fdcb5]">Guides for your situation</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[40px]">Urgent or planned—the smart move is different.</h2></div><div className="mt-10 grid gap-4 md:grid-cols-2">
      <GuideCard to="/emergency-cash" icon={<Zap className="h-5 w-5" />} title="Emergency cash" text="Car repairs, medical bills, rent gaps. Find the fastest options that won't trap you in fees." cta="Explore emergency options" />
      <GuideCard to="/planned-expenses" icon={<CalendarRange className="h-5 w-5" />} title="Planned expenses" text="Debt consolidation, home projects, moving. Use your time to lock in the lowest total cost." cta="Explore planned options" />
    </div></div></section>
    <RepaymentCalculator />
    <QuestionsLibrary />
    <ClosingCta />
  </main><Footer /><MobileStickyCta /></div></LoanEstimateProvider>;
}

function GuideCard({ to, icon, title, text, cta }: {to: string;icon: React.ReactNode;title: string;text: string;cta: string;}) {
  return <Link to={to} className="group rounded-[20px] border border-white/10 bg-white/5 p-7 transition hover:-translate-y-1 hover:bg-white/10"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">{icon}</span><h3 className="mt-8 font-heading text-2xl font-extrabold">{title}</h3><p className="mt-2 max-w-md text-sm leading-6 text-[#b5c9c1]">{text}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sun">{cta}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>;
}