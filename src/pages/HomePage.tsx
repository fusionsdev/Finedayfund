import React from "react";
import { ArrowRight, CalendarRange, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { LoanEstimateProvider } from "../contexts/LoanEstimateContext";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { LoanMatchGuide } from "../components/LoanMatchGuide";
import { LoanOptionsOverview } from "../components/LoanOptionsOverview";
import { QuestionsLibrary } from "../components/QuestionsLibrary";
import { RepaymentCalculator } from "../components/RepaymentCalculator";
import { ClosingCta, HowItWorks, MobileStickyCta } from "../components/SharedSections";

const heroPoints = ["Free", "No personal details", "Won't affect your credit"];

export function HomePage() {
  return <LoanEstimateProvider><div className="min-h-screen w-full bg-background font-sans text-ink"><Header /><main id="top">
    <section className="bg-mist px-5 pb-20 pt-14 lg:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_.95fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Independent loan guide</p>
          <h1 className="mt-5 max-w-[560px] font-heading text-[42px] font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-[60px]">Find the right cash option.</h1>
          <p className="mt-5 max-w-[460px] text-[18px] leading-7 text-sub">Four questions. One clear recommendation. Know the real cost before you borrow.</p>
          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-ink">{heroPoints.map((point) => <li key={point} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />{point}</li>)}</ul>
          <p className="mt-10 max-w-[460px] text-xs leading-5 text-sub">FinedayFunding is not a lender. Rates, terms, and approval are set by lenders.</p>
        </div>
        <div className="mx-auto w-full max-w-[520px]"><LoanMatchGuide /></div>
      </div>
    </section>
    <HowItWorks />
    <LoanOptionsOverview compact />
    <section className="bg-white px-5 pb-20 sm:pb-24"><div className="mx-auto grid max-w-[1120px] gap-4 md:grid-cols-2">
      <GuideCard to="/emergency-cash" icon={<Zap className="h-5 w-5" />} title="Emergency cash" text="Fast options for urgent bills." />
      <GuideCard to="/planned-expenses" icon={<CalendarRange className="h-5 w-5" />} title="Planned expenses" text="Lower your total cost with time." />
    </div></section>
    <RepaymentCalculator />
    <QuestionsLibrary compact />
    <ClosingCta />
  </main><Footer /><MobileStickyCta /></div></LoanEstimateProvider>;
}

function GuideCard({ to, icon, title, text }: {to: string;icon: React.ReactNode;title: string;text: string;}) {
  return <Link to={to} className="group flex items-center gap-5 rounded-[20px] bg-ink p-6 text-white transition hover:-translate-y-0.5 sm:p-7"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand">{icon}</span><span className="flex-1"><span className="block font-heading text-xl font-extrabold">{title}</span><span className="mt-1 block text-sm text-[#b5c9c1]">{text}</span></span><ArrowRight className="h-5 w-5 shrink-0 text-sun transition group-hover:translate-x-1" /></Link>;
}