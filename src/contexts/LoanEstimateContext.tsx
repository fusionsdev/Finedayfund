import React, { createContext, useContext, useMemo, useState } from "react";

export type LoanEstimate = {amount: number;apr: number;months: number;};
type LoanEstimateContextValue = {estimate: LoanEstimate | null;version: number;setEstimate: (estimate: LoanEstimate) => void;};

const STORAGE_KEY = "fdf-loan-estimate";
const LoanEstimateContext = createContext<LoanEstimateContextValue | null>(null);

function takeStoredEstimate(): LoanEstimate | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    window.sessionStorage.removeItem(STORAGE_KEY);
    const parsed = JSON.parse(raw) as Partial<LoanEstimate>;
    if (typeof parsed.amount === "number" && typeof parsed.apr === "number" && typeof parsed.months === "number") {
      return { amount: parsed.amount, apr: parsed.apr, months: parsed.months };
    }
  } catch {
    return null;
  }
  return null;
}

export function LoanEstimateProvider({ children }: {children: React.ReactNode;}) {
  const [state, setState] = useState<{estimate: LoanEstimate | null;version: number;}>(() => {
    const stored = takeStoredEstimate();
    return { estimate: stored, version: stored ? 1 : 0 };
  });
  const value = useMemo<LoanEstimateContextValue>(() => ({
    estimate: state.estimate,
    version: state.version,
    setEstimate: (estimate) => setState((current) => ({ estimate, version: current.version + 1 }))
  }), [state]);
  return <LoanEstimateContext.Provider value={value}>{children}</LoanEstimateContext.Provider>;
}

export function useLoanEstimate(): LoanEstimateContextValue {
  return useContext(LoanEstimateContext) ?? { estimate: null, version: 0, setEstimate: () => undefined };
}

/** Saves an estimate so the calculator on another page can prefill it after navigation. */
export function storeEstimateForNextPage(estimate: LoanEstimate) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(estimate));
  } catch {

    // Storage unavailable; the calculator will use its defaults.
  }}