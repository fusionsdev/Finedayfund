import React from "react";
import { ArrowRight, CircleDollarSign, OctagonX, PauseCircle, ThumbsUp } from "lucide-react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { LoanMatchGuide } from "../components/LoanMatchGuide";
import { LoanOptionsOverview } from "../components/LoanOptionsOverview";
import { QuestionsLibrary } from "../components/QuestionsLibrary";
import { RepaymentCalculator } from "../components/RepaymentCalculator";
import { ClosingCta, EducationalDisclaimer, MobileStickyCta, TrustStrip } from "../components/SharedSections";
import { InlineCtaBanner } from "../components/ConversionSections";
import { LoanEstimateProvider } from "../contexts/LoanEstimateContext";
import { loanGuides, type GuideKind } from "../data/loanGuides";

type LoanGuidePageProps = {kind: GuideKind;};

const lenderQuestions = ["What is the APR, including all fees?", "What is the total amount I'll repay?", "Is prequalification a soft credit check?", "Are there origination or prepayment fees?", "How soon will funds arrive?", "What happens if I miss a payment?"];

export function LoanGuidePage({ kind }: LoanGuidePageProps) {
  const content = loanGuides[kind];
  return <LoanEstimateProvider><div className="min-h-screen w-full bg-background font-sans text-ink"><Header /><main id="top">
    <section className="relative overflow-hidden bg-mist px-5 pb-16 pt-10 lg:px-8 lg:pb-20 lg:pt-14"><div className="relative mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">{content.eyebrow}</p>
        <h1 className="mt-4 max-w-[620px] font-heading text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[52px]">{content.heroTitle}</h1>
        <p className="mt-5 max-w-[560px] text-[17px] leading-7 text-sub">{content.heroDescription}</p>
        <div className="mt-7 grid max-w-[560px] gap-5 sm:grid-cols-[180px_1fr] sm:items-center"><img src={content.heroImage} alt={content.heroImageAlt} className="aspect-square w-full rounded-[20px] object-cover sm:w-[180px]" /><div><a href="#use-cases" className="inline-flex items-center gap-2 text-sm font-bold text-brand-dark hover:underline">See common costs <ArrowRight className="h-4 w-4" /></a><div className="mt-4"><EducationalDisclaimer /></div></div></div>
      </div>
      <div className="mx-auto w-full max-w-[520px]"><LoanMatchGuide defaultPurpose={content.defaultPurpose} /></div>
    </div></section>
    <TrustStrip />

    <section id="use-cases" className="scroll-mt-28 bg-white px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]"><div className="max-w-[640px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">{content.label} situations</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[40px]">Typical costs and smart first moves.</h2></div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">{content.useCases.map((item) => <article key={item.title} className="rounded-[20px] border border-line p-6"><div className="flex items-start justify-between gap-4"><h3 className="font-heading text-xl font-extrabold">{item.title}</h3><span className="shrink-0 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand-dark">{item.typicalCost}</span></div><p className="mt-2 text-sm leading-6 text-sub">{item.description}</p><ul className="mt-4 space-y-1.5 border-t border-line pt-4">{item.tips.map((tip) => <li key={tip} className="text-sm text-sub">• {tip}</li>)}</ul></article>)}</div>
      <p className="mt-4 text-xs leading-5 text-sub">Cost ranges are broad educational estimates only and vary by location, provider, and circumstances.</p>
      <div className="mt-10"><InlineCtaBanner title={`Not sure which option fits your ${content.label.toLowerCase()} need?`} text="Answer four quick questions to see the option worth comparing first—free, private, and no credit check." /></div>
    </div></section>

    <section className="bg-mist px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]"><div className="max-w-[620px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Gut check</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[40px]">Should you borrow right now?</h2></div><div className="mt-10 grid gap-4 md:grid-cols-3">
      <SignCard icon={<ThumbsUp className="h-5 w-5" />} title="Borrowing may fit" items={content.fitSigns} tone="good" />
      <SignCard icon={<PauseCircle className="h-5 w-5" />} title="Slow down & compare" items={content.slowSigns} tone="pause" />
      <SignCard icon={<OctagonX className="h-5 w-5" />} title="Walk away" items={content.avoidSigns} tone="stop" />
    </div><div className="mt-10"><InlineCtaBanner title="Ready to compare with confidence?" text="Get a personalized starting point with typical APRs and safer alternatives in about 60 seconds." cta="Start the free finder" /></div></div></section>

    <section className="bg-white px-5 py-20 sm:py-24"><div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Before you sign</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em]">Six questions to ask every lender.</h2><p className="mt-4 text-[15px] leading-6 text-sub">Get the answers in writing so you can compare offers fairly.</p></div><div className="grid gap-3 sm:grid-cols-2">{lenderQuestions.map((q) => <div key={q} className="flex gap-3 rounded-xl border border-line bg-mist p-4"><CircleDollarSign className="mt-0.5 h-5 w-5 shrink-0 text-brand" /><p className="text-sm font-semibold leading-6 text-ink">{q}</p></div>)}</div></div></section>

    <LoanOptionsOverview />
    <RepaymentCalculator />
    <QuestionsLibrary topicLabel={content.label} extraQuestions={content.faq} />
    <ClosingCta label={content.label.toLowerCase()} />
  </main><Footer /><MobileStickyCta /></div></LoanEstimateProvider>;
}

function SignCard({ icon, title, items, tone }: {icon: React.ReactNode;title: string;items: string[];tone: "good" | "pause" | "stop";}) {
  const styles = tone === "stop" ? "border-caution-line bg-caution-soft text-caution" : tone === "pause" ? "border-[#ecd9a8] bg-[#fffaeb] text-[#a07614]" : "border-brand-line bg-white text-brand-dark";
  return <article className={`rounded-[20px] border p-6 ${styles}`}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">{icon}</span><h3 className="mt-6 font-heading text-xl font-extrabold text-ink">{title}</h3><ul className="mt-4 space-y-3">{items.map((item) => <li key={item} className="text-sm leading-5 text-sub">• {item}</li>)}</ul></article>;
}