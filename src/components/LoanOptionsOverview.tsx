import React from "react";
import { AlertTriangle, Building2, CreditCard, HandCoins, Layers, LifeBuoy, TriangleAlert } from "lucide-react";
import { borrowingAlternatives, loanRedFlags, loanTypes } from "../data/loanEducation";

const icons: Record<string, React.ElementType> = { installment: HandCoins, "credit-union": Building2, card: CreditCard, consolidation: Layers, "high-cost": TriangleAlert };

type LoanOptionsOverviewProps = {compact?: boolean;};

export function LoanOptionsOverview({ compact = false }: LoanOptionsOverviewProps) {
  if (compact) return <CompactOverview />;
  return <section id="loan-options" className="scroll-mt-28 bg-white px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]">
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><div className="max-w-[640px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Cash loan options compared</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">Know what each option really costs.</h2><p className="mt-4 text-[16px] leading-7 text-sub">Side-by-side typical rates, amounts, and terms—so you can spot the right fit and steer clear of expensive traps.</p></div><a href="#match" className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-ink px-5 py-3 text-sm font-bold text-ink transition hover:bg-ink hover:text-white">Which one fits me?</a></div>
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{loanTypes.map((loan) => {const Icon = icons[loan.id];return <article key={loan.id} className={`flex flex-col rounded-[20px] border p-6 transition ${loan.caution ? "border-caution-line bg-caution-soft" : "border-line bg-white hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(15,42,36,0.08)]"}`}>
      <div className="flex items-start justify-between gap-3"><span className={`flex h-11 w-11 items-center justify-center rounded-xl ${loan.caution ? "bg-white text-caution" : "bg-brand-soft text-brand-dark"}`}><Icon className="h-5 w-5" /></span><span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ${loan.caution ? "bg-white text-caution" : "bg-mist text-brand-dark"}`}>{loan.bestFor}</span></div>
      <h3 className="mt-6 font-heading text-xl font-extrabold text-ink">{loan.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-sub">{loan.description}</p>
      <Stats apr={loan.aprRange} amount={loan.amountRange} term={loan.term} caution={loan.caution} />
    </article>;})}
      <article className="rounded-[20px] bg-ink p-6 text-white md:col-span-2 lg:col-span-1"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-sun"><LifeBuoy className="h-5 w-5" /></span><h3 className="mt-6 font-heading text-xl font-extrabold">Check these before borrowing</h3><ul className="mt-4 space-y-3">{borrowingAlternatives.map((alt) => <li key={alt.title}><p className="text-sm font-bold">{alt.title}</p><p className="text-[13px] leading-5 text-[#b5c9c1]">{alt.text}</p></li>)}</ul></article>
    </div>
    <p className="mt-4 text-xs leading-5 text-sub">Ranges are broad educational estimates based on commonly published market ranges, not offers. Actual APRs and terms depend on the lender, your state, and your credit profile.</p>
    <div className="mt-8 rounded-[20px] border border-[#ecd9a8] bg-[#fffaeb] p-6"><div className="flex gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#a07614]" /><div><h3 className="font-heading font-extrabold text-ink">Red flags worth walking away from</h3><ul className="mt-3 grid gap-2 md:grid-cols-2">{loanRedFlags.map((flag) => <li key={flag} className="text-sm leading-6 text-[#5f5233]">• {flag}</li>)}</ul></div></div></div>
  </div></section>;
}

function CompactOverview() {
  return <section id="loan-options" className="scroll-mt-28 bg-white px-5 pb-12 pt-4"><div className="mx-auto max-w-[1120px]">
    <div className="border-t border-line pt-20 sm:pt-24"><h2 className="font-heading text-[32px] font-extrabold tracking-[-0.03em] text-ink sm:text-[38px]">Options at a glance.</h2><p className="mt-3 text-[16px] text-sub">Typical rates and terms, side by side.</p></div>
    <ul className="mt-10 divide-y divide-line border-y border-line">{loanTypes.map((loan) => {const Icon = icons[loan.id];return <li key={loan.id} className="grid items-center gap-4 py-5 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div className="flex items-center gap-3"><span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${loan.caution ? "bg-caution-soft text-caution" : "bg-brand-soft text-brand-dark"}`}><Icon className="h-5 w-5" /></span><span><span className="block font-heading text-[16px] font-extrabold text-ink">{loan.title}</span>{loan.caution && <span className="block text-xs font-semibold text-caution">Use extreme caution</span>}</span></div>
      <Cell label="APR" value={loan.aprRange} caution={loan.caution} /><Cell label="Amount" value={loan.amountRange} /><Cell label="Term" value={loan.term} />
    </li>;})}</ul>
    <p className="mt-4 text-xs leading-5 text-sub">Educational estimates, not offers. Actual terms depend on the lender and your credit profile.</p>
  </div></section>;
}

function Cell({ label, value, caution }: {label: string;value: string;caution?: boolean;}) {
  return <div className="flex justify-between gap-3 pl-[52px] sm:block sm:pl-0"><span className="text-[11px] font-bold uppercase tracking-[0.08em] text-sub">{label}</span><span className={`block text-sm font-bold sm:mt-0.5 ${caution ? "text-caution" : "text-ink"}`}>{value}</span></div>;
}

function Stats({ apr, amount, term, caution }: {apr: string;amount: string;term: string;caution?: boolean;}) {
  return <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-black/5 pt-4 text-center"><div><dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-sub">APR</dt><dd className={`mt-1 text-[13px] font-bold ${caution ? "text-caution" : "text-ink"}`}>{apr}</dd></div><div><dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-sub">Amount</dt><dd className="mt-1 text-[13px] font-bold text-ink">{amount}</dd></div><div><dt className="text-[10px] font-bold uppercase tracking-[0.08em] text-sub">Term</dt><dd className="mt-1 text-[13px] font-bold text-ink">{term}</dd></div></dl>;
}