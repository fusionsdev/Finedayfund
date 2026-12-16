import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calculator, Car, Check, Clock, CreditCard, HeartPulse, Home, Layers, Lock, RotateCcw, ShoppingBag, TriangleAlert, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { storeEstimateForNextPage, useLoanEstimate } from "../contexts/LoanEstimateContext";
import { getLoanEstimate, getLoanMatch, type AmountBand, type CreditBand, type LoanAnswers, type LoanPurpose, type Timing } from "../utils/loanMatch";

type LoanMatchGuideProps = {defaultPurpose?: LoanPurpose;};
type DraftAnswers = Partial<LoanAnswers>;
type Option<T> = {value: T;label: string;detail?: string;icon?: React.ReactNode;};

const purposeOptions: Option<LoanPurpose>[] = [
{ value: "emergency", label: "Emergency expense", detail: "Unexpected, urgent cost", icon: <Zap className="h-5 w-5" /> },
{ value: "car", label: "Car repair", detail: "Get back on the road", icon: <Car className="h-5 w-5" /> },
{ value: "medical", label: "Medical or dental", detail: "Bills and procedures", icon: <HeartPulse className="h-5 w-5" /> },
{ value: "bills", label: "Rent or bills", detail: "Cover a short gap", icon: <Home className="h-5 w-5" /> },
{ value: "consolidation", label: "Consolidate debt", detail: "Combine balances", icon: <Layers className="h-5 w-5" /> },
{ value: "purchase", label: "Planned purchase", detail: "Home, moving, big buys", icon: <ShoppingBag className="h-5 w-5" /> }];

const amountOptions: Option<AmountBand>[] = [{ value: "under-500", label: "Under $500" }, { value: "500-2500", label: "$500–$2,500" }, { value: "2500-10000", label: "$2,500–$10,000" }, { value: "over-10000", label: "Over $10,000" }];
const timingOptions: Option<Timing>[] = [{ value: "today", label: "As soon as possible", detail: "Today or tomorrow", icon: <Zap className="h-5 w-5" /> }, { value: "week", label: "Within a week", detail: "Some time to compare", icon: <Clock className="h-5 w-5" /> }, { value: "planned", label: "Planning ahead", detail: "Weeks or more", icon: <Check className="h-5 w-5" /> }];
const creditOptions: Option<CreditBand>[] = [{ value: "excellent", label: "Excellent", detail: "720+" }, { value: "good", label: "Good", detail: "660–719" }, { value: "fair", label: "Fair", detail: "600–659" }, { value: "rebuilding", label: "Rebuilding", detail: "Below 600 / not sure" }];
const stepLabels = ["Purpose", "Amount", "Timing", "Credit"];
const stepKeys: Array<keyof LoanAnswers> = ["purpose", "amount", "timing", "credit"];

export function LoanMatchGuide({ defaultPurpose }: LoanMatchGuideProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<DraftAnswers>({ purpose: defaultPurpose });
  const advanceTimer = useRef<number | null>(null);
  const { setEstimate } = useLoanEstimate();
  const navigate = useNavigate();

  useEffect(() => {setAnswers((current) => ({ ...current, purpose: defaultPurpose ?? current.purpose }));}, [defaultPurpose]);
  useEffect(() => () => {if (advanceTimer.current) window.clearTimeout(advanceTimer.current);}, []);

  const complete = answers.purpose && answers.amount && answers.timing && answers.credit;
  const result = step === 4 && complete ? getLoanMatch(answers as LoanAnswers) : null;

  function goTo(next: number) {
    if (advanceTimer.current) {window.clearTimeout(advanceTimer.current);advanceTimer.current = null;}
    setStep(next);
  }

  function choose<K extends keyof LoanAnswers>(key: K, value: LoanAnswers[K]) {
    if (advanceTimer.current) return;
    const fromStep = step;
    setAnswers((current) => ({ ...current, [key]: value }));
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      setStep(Math.min(fromStep + 1, 4));
    }, 180);
  }

  function restart() {goTo(0);setAnswers({ purpose: defaultPurpose });}

  function estimatePayment() {
    if (!complete) return;
    const estimate = getLoanEstimate(answers as LoanAnswers);
    const calculator = document.getElementById("calculator");
    if (calculator) {
      setEstimate(estimate);
      calculator.scrollIntoView({ behavior: "smooth" });
    } else {
      storeEstimateForNextPage(estimate);
      navigate("/#calculator");
    }
  }

  return <div id="match" className="scroll-mt-32 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_24px_60px_rgba(15,42,36,0.12)]">
    <div className="flex items-center justify-between gap-3 bg-ink px-5 py-3.5 text-white"><p className="font-heading text-sm font-bold">Free loan option finder</p><span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#a9d9c5]"><Lock className="h-3 w-3" />Free · Private</span></div>
    <div className="p-5 sm:p-6">
      {!result && <div className="flex gap-1.5" aria-label={`Step ${step + 1} of 4`}>{stepLabels.map((label, index) => <div key={label} className="flex-1"><div className={`h-1.5 rounded-full transition-colors ${index <= step ? "bg-brand" : "bg-line"}`} /><span className={`mt-1.5 hidden text-[10px] font-semibold sm:block ${index <= step ? "text-brand-dark" : "text-sub"}`}>{label}</span></div>)}</div>}
      <AnimatePresence mode="wait">
        <motion.div key={result ? "result" : step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.18 }}>
          {result ? <Result result={result} onRestart={restart} onEstimate={estimatePayment} /> : <div className="mt-5 min-h-[300px]">
            {step === 0 && <Question title="What do you need the cash for?" description="Pick the closest match."><div className="grid grid-cols-2 gap-2.5">{purposeOptions.map((o) => <Choice key={o.value} option={o} selected={answers.purpose === o.value} onClick={() => choose("purpose", o.value)} />)}</div></Question>}
            {step === 1 && <Question title="How much do you need?" description="A rough range is fine."><div className="grid grid-cols-2 gap-2.5">{amountOptions.map((o) => <Choice key={o.value} option={{ ...o, icon: <span className="text-sm font-bold">$</span> }} selected={answers.amount === o.value} onClick={() => choose("amount", o.value)} />)}</div></Question>}
            {step === 2 && <Question title="How soon do you need it?" description="Timing changes which options make sense."><div className="grid gap-2.5">{timingOptions.map((o) => <Choice key={o.value} option={o} selected={answers.timing === o.value} onClick={() => choose("timing", o.value)} />)}</div></Question>}
            {step === 3 && <Question title="How would you describe your credit?" description="Self-reported only—we never check your credit."><div className="grid grid-cols-2 gap-2.5">{creditOptions.map((o) => <Choice key={o.value} option={{ ...o, icon: <CreditCard className="h-5 w-5" /> }} selected={answers.credit === o.value} onClick={() => choose("credit", o.value)} />)}</div></Question>}
          </div>}
        </motion.div>
      </AnimatePresence>
      {!result && <div className="mt-5 flex items-center justify-between border-t border-line pt-4"><button type="button" disabled={step === 0} onClick={() => goTo(step - 1)} className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-semibold text-sub transition hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:opacity-40"><ArrowLeft className="h-4 w-4" /> Back</button><button type="button" disabled={!answers[stepKeys[step]]} onClick={() => goTo(step + 1)} className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40">{step === 3 ? "See my option" : "Continue"}<ArrowRight className="h-4 w-4" /></button></div>}
    </div>
  </div>;
}

function Result({ result, onRestart, onEstimate }: {result: ReturnType<typeof getLoanMatch>;onRestart: () => void;onEstimate: () => void;}) {
  return <div role="status">
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-dark"><Check className="h-3.5 w-3.5" />Your best-fit starting point</span>
    <h3 className="mt-3 font-heading text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-ink">{result.title}</h3>
    <p className="mt-2 text-sm leading-6 text-sub">{result.summary}</p>
    <div className="mt-4 grid grid-cols-2 gap-2.5"><div className="rounded-xl bg-mist p-3"><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-sub">Typical APR</p><p className="mt-1 text-sm font-bold text-ink">{result.aprRange}</p></div><div className="rounded-xl bg-mist p-3"><p className="text-[10px] font-bold uppercase tracking-[0.1em] text-sub">Typical amount</p><p className="mt-1 text-sm font-bold text-ink">{result.amountRange}</p></div></div>
    <p className="mt-3 rounded-xl border border-brand-line bg-brand-soft/60 p-3.5 text-sm leading-6 text-ink">{result.why}</p>
    <div className="mt-4 grid gap-4 sm:grid-cols-2"><div><h4 className="text-xs font-bold uppercase tracking-[0.1em] text-ink">Ask every lender</h4><ul className="mt-2 space-y-1.5">{result.questions.map((q) => <li key={q} className="flex gap-2 text-[13px] leading-5 text-sub"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />{q}</li>)}</ul></div><div><h4 className="text-xs font-bold uppercase tracking-[0.1em] text-ink">Also compare</h4><ul className="mt-2 space-y-1.5">{result.alternatives.map((a) => <li key={a} className="text-[13px] leading-5 text-sub">• {a}</li>)}</ul></div></div>
    {result.caution && <p className="mt-4 flex gap-2 rounded-xl border border-caution-line bg-caution-soft p-3 text-[13px] leading-5 text-[#7a3410]"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-caution" />{result.caution}</p>}
    <div className="mt-5 flex flex-wrap gap-2.5"><button type="button" onClick={onEstimate} className="inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"><Calculator className="h-4 w-4" />Estimate my payment</button><button type="button" onClick={onRestart} className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold text-ink transition hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"><RotateCcw className="h-4 w-4" />Start again</button></div>
    <p className="mt-4 text-[11px] leading-4 text-sub">Educational guidance only—not credit approval or financial advice. Eligibility, rates, fees, and terms are set by each lender.</p>
  </div>;
}

function Question({ title, description, children }: {title: string;description: string;children: React.ReactNode;}) {
  return <div><h3 className="font-heading text-[22px] font-extrabold tracking-[-0.02em] text-ink">{title}</h3><p className="mt-1 text-sm text-sub">{description}</p><div className="mt-4">{children}</div></div>;
}

function Choice<T>({ option, selected, onClick }: {option: Option<T>;selected: boolean;onClick: () => void;}) {
  return <button type="button" onClick={onClick} aria-pressed={selected} className={`flex min-h-[64px] items-center gap-3 rounded-xl border-2 p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${selected ? "border-brand bg-brand-soft" : "border-line bg-white hover:border-brand-line hover:bg-mist"}`}>{option.icon && <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${selected ? "bg-brand text-white" : "bg-mist text-brand-dark"}`}>{option.icon}</span>}<span className="min-w-0"><span className="block text-sm font-bold text-ink">{option.label}</span>{option.detail && <span className="mt-0.5 block text-xs text-sub">{option.detail}</span>}</span></button>;
}