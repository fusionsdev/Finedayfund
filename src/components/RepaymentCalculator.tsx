import { useEffect, useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { useLoanEstimate } from "../contexts/useLoanEstimate";
import { formatCurrency, monthlyPayment } from "../utils/loanMath";

export function RepaymentCalculator() {
  const [amount, setAmount] = useState(5000);
  const [months, setMonths] = useState(36);
  const [apr, setApr] = useState(15.99);
  const [prefilled, setPrefilled] = useState(false);
  const { estimate, version } = useLoanEstimate();

  useEffect(() => {
    if (!estimate) return;
    setAmount(estimate.amount);
    setMonths(estimate.months);
    setApr(estimate.apr);
    setPrefilled(true);
  }, [estimate, version]);

  const { payment, total, interest } = useMemo(() => {
    const p = monthlyPayment(amount, apr, months);
    return { payment: p, total: p * months, interest: p * months - amount };
  }, [amount, months, apr]);
  const interestShare = Math.round(interest / total * 100);

  function manual(setter: (value: number) => void) {
    return (value: number) => {setter(value);setPrefilled(false);};
  }

  return <section id="calculator" className="scroll-mt-28 bg-mist px-5 py-20 sm:py-24"><div className="mx-auto max-w-[1120px]">
    <div className="max-w-[640px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Repayment calculator</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">See the true cost before you borrow.</h2><p className="mt-4 text-[16px] leading-7 text-sub">Adjust the amount, term, and APR to compare monthly payments with total repayment.</p></div>
    <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
      <div className="space-y-7 rounded-[24px] border border-line bg-white p-6 sm:p-8">
        {prefilled && <p className="flex items-start gap-2 rounded-xl bg-brand-soft px-3.5 py-2.5 text-[13px] font-semibold leading-5 text-brand-dark" role="status"><Sparkles className="mt-0.5 h-4 w-4 shrink-0" />Example loan for comparison. Adjust the amount, term and APR to match your own figures.</p>}
        <Slider id="calc-amount" label="Loan amount" display={formatCurrency(amount)} min={100} max={50000} step={50} value={amount} onChange={manual(setAmount)} minLabel="$100" maxLabel="$50,000" />
        <Slider id="calc-term" label="Repayment term" display={`${months} months`} min={6} max={84} step={6} value={months} onChange={manual(setMonths)} minLabel="6 mo" maxLabel="84 mo" />
        <Slider id="calc-apr" label="APR" display={`${apr.toFixed(2)}%`} min={0} max={36} step={0.01} value={apr} onChange={manual(setApr)} minLabel="0%" maxLabel="36%" />
      </div>
      <div className="flex flex-col rounded-[24px] bg-ink p-6 text-white sm:p-8" aria-live="polite">
        <p className="text-sm font-medium text-[#a9d9c5]">Estimated monthly payment</p>
        <p className="mt-1 font-heading text-[36px] sm:text-[52px] font-extrabold leading-none tracking-[-0.03em]">{formatCurrency(payment, 2)}</p>
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6"><div><p className="text-xs text-[#a9d9c5]">Total interest</p><p className="mt-1 text-xl font-bold">{formatCurrency(interest)}</p></div><div><p className="text-xs text-[#a9d9c5]">Total repayment</p><p className="mt-1 text-xl font-bold">{formatCurrency(total)}</p></div></div>
        <div className="mt-6"><div className="flex h-3 overflow-hidden rounded-full bg-white/10"><div className="bg-brand" style={{ width: `${100 - interestShare}%` }} /><div className="bg-sun" style={{ width: `${interestShare}%` }} /></div><div className="mt-2 flex justify-between text-[11px] text-[#a9d9c5]"><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-brand" />Principal {100 - interestShare}%</span><span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-sun" />Interest {interestShare}%</span></div></div>
        <p className="mt-auto pt-6 text-[11px] leading-4 text-[#b5c9c1]">Estimates exclude origination and other fees and are for illustration only. Your actual APR and terms will be set by a lender.</p>
      </div>
    </div>
  </div></section>;
}

type SliderProps = {id: string;label: string;display: string;min: number;max: number;step: number;value: number;onChange: (value: number) => void;minLabel: string;maxLabel: string;};
function Slider({ id, label, display, min, max, step, value, onChange, minLabel, maxLabel }: SliderProps) {
  return <div><div className="flex items-baseline justify-between"><label htmlFor={id} className="text-sm font-semibold text-ink">{label}</label><span className="font-heading text-xl font-extrabold text-ink">{display}</span></div><input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 h-2 w-full cursor-pointer" /><div className="mt-1 flex justify-between text-[11px] text-sub"><span>{minLabel}</span><span>{maxLabel}</span></div></div>;
}