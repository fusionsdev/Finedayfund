import { createContext, useContext } from "react";

export type LoanEstimate = {amount: number;apr: number;months: number;};
export type LoanEstimateContextValue = {estimate: LoanEstimate | null;version: number;setEstimate: (estimate: LoanEstimate) => void;};

export const LoanEstimateContext = createContext<LoanEstimateContextValue | null>(null);

export function useLoanEstimate(): LoanEstimateContextValue {
  return useContext(LoanEstimateContext) ?? { estimate: null, version: 0, setEstimate: () => undefined };
}