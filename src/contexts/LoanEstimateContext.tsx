import React, { useMemo, useState } from "react";
import { LoanEstimateContext, type LoanEstimate, type LoanEstimateContextValue } from "./useLoanEstimate";

export function LoanEstimateProvider({ children }: {children: React.ReactNode;}) {
  const [state, setState] = useState<{estimate: LoanEstimate | null;version: number;}>({ estimate: null, version: 0 });
  const value = useMemo<LoanEstimateContextValue>(() => ({
    estimate: state.estimate,
    version: state.version,
    setEstimate: (estimate) => setState((current) => ({ estimate, version: current.version + 1 }))
  }), [state]);
  return <LoanEstimateContext.Provider value={value}>{children}</LoanEstimateContext.Provider>;
}
