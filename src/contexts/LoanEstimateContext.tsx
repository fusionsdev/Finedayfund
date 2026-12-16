import React, { createContext, useContext, useMemo, useState } from "react";

export type LoanEstimate = {amount: number;apr: number;months: number;};
type LoanEstimateContextValue = {estimate: LoanEstimate | null;version: number;setEstimate: (estimate: LoanEstimate) => void;};

const LoanEstimateContext = createContext<LoanEstimateContextValue | null>(null);

export function LoanEstimateProvider({ children }: {children: React.ReactNode;}) {
  const [state, setState] = useState<{estimate: LoanEstimate | null;version: number;}>({ estimate: null, version: 0 });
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