export type LoanPurpose = "emergency" | "medical" | "car" | "bills" | "consolidation" | "purchase";
export type AmountBand = "under-500" | "500-2500" | "2500-10000" | "over-10000";
export type Timing = "today" | "week" | "planned";
export type CreditBand = "excellent" | "good" | "fair" | "rebuilding";
export type LoanAnswers = {purpose: LoanPurpose;amount: AmountBand;timing: Timing;credit: CreditBand;};
export type LoanMatch = {
  title: string;
  summary: string;
  why: string;
  aprRange: string;
  amountRange: string;
  questions: string[];
  alternatives: string[];
  caution?: string;
};

const amountByBand: Record<AmountBand, number> = { "under-500": 300, "500-2500": 1500, "2500-10000": 5000, "over-10000": 15000 };
const monthsByBand: Record<AmountBand, number> = { "under-500": 6, "500-2500": 12, "2500-10000": 36, "over-10000": 60 };
const aprByCredit: Record<CreditBand, number> = { excellent: 9.99, good: 14.99, fair: 22.99, rebuilding: 29.99 };

export function getLoanEstimate(answers: LoanAnswers): {amount: number;apr: number;months: number;} {
  const baseApr = aprByCredit[answers.credit];
  const apr = answers.amount === "under-500" ? Math.min(baseApr, 28) : baseApr;
  return { amount: amountByBand[answers.amount], apr, months: monthsByBand[answers.amount] };
}

const highCostCaution = "Short-term payday and car-title loans can carry APRs above 300% and short repayment windows. Compare every safer option first.";

export function getLoanMatch(answers: LoanAnswers): LoanMatch {
  const lowerCredit = answers.credit === "fair" || answers.credit === "rebuilding";

  if (answers.purpose === "consolidation") {
    if (answers.credit === "rebuilding" || answers.amount === "under-500" || answers.amount === "500-2500") {
      return {
        title: "Talk to a nonprofit credit counselor",
        summary: "A debt management plan through a nonprofit agency may lower interest on existing balances without taking on a new loan.",
        why: answers.credit !== "rebuilding"
          ? "Some consolidation loans have minimum amounts above your balance. Compare fees and repayment plans before borrowing more."
          : "When credit is rebuilding, consolidation loan offers may not beat your current rates. A counselor can review your budget for free or a low fee.",
        aprRange: "Often reduced card rates",
        amountRange: "Based on current balances",
        questions: ["Is the agency a nonprofit and accredited?", "What monthly fee applies?", "Will accounts need to be closed?"],
        alternatives: ["Credit union consolidation loan", "Hardship plans from current creditors", "Balance-transfer card when credit improves"]
      };
    }
    return {
      title: "Compare debt consolidation loans",
      summary: "A fixed-rate installment loan can combine several high-interest balances into one predictable monthly payment.",
      why: "It helps only if the new APR and fees are lower than what you pay today—and you avoid building new balances afterward.",
      aprRange: "About 7%–36% APR",
      amountRange: "$2,000–$50,000",
      questions: ["Is the new APR lower than my current average rate?", "Is there an origination fee?", "Can the lender pay creditors directly?"],
      alternatives: ["0% intro APR balance-transfer card", "Nonprofit credit counseling", "Credit union consolidation loan"]
    };
  }

  if (answers.purpose === "medical") {
    return {
      title: "Ask the provider for a payment plan first",
      summary: "Many hospitals and clinics offer interest-free payment plans or financial assistance before you need a loan.",
      why: "Nonprofit hospitals are required to have financial-assistance policies. Request an itemized bill and ask what help is available, then compare personal loans if needed.",
      aprRange: "Often 0% with the provider",
      amountRange: "Based on the bill",
      questions: ["Can I get an itemized bill?", "Do I qualify for financial assistance?", "Is an interest-free payment plan available?"],
      alternatives: ["Personal installment loan", "Credit union small-dollar loan", "Health savings account funds"]
    };
  }

  if (answers.amount === "under-500") {
    return {
      title: "Look at credit union small-dollar loans",
      summary: "Payday Alternative Loans (PALs) from federal credit unions are designed for small, short-term needs at capped rates.",
      why: "PAL APRs are capped at 28%, far below typical payday loans. Some employers also offer paycheck advances with little or no cost.",
      aprRange: "Up to 28% APR",
      amountRange: "$200–$2,000",
      questions: ["Do I need to be a member first, and for how long?", "What is the application fee?", "How fast are funds available?"],
      alternatives: ["Employer paycheck advance", "Bill due-date extension", "Local assistance programs"],
      caution: highCostCaution
    };
  }

  if (lowerCredit && answers.amount === "500-2500") {
    return {
      title: "Compare credit union and secured personal loans",
      summary: "Credit unions often consider your whole relationship—not just your score—and secured or co-signed loans can lower your rate.",
      why: "With fair or rebuilding credit, prequalifying with a soft credit check lets you compare real offers without affecting your score.",
      aprRange: "About 18%–36% APR",
      amountRange: "$500–$5,000",
      questions: ["Can I prequalify with a soft credit check?", "Would a co-signer or savings-secured loan lower my APR?", "Are there prepayment penalties?"],
      alternatives: ["Credit union PAL", "Bill payment plan with the provider", "Borrowing from family with a written agreement"],
      caution: highCostCaution
    };
  }

  if (answers.timing === "planned" && !lowerCredit && answers.amount !== "over-10000" && answers.purpose === "purchase") {
    return {
      title: "Consider a 0% intro APR card or personal loan",
      summary: "For a planned purchase you can repay within 12–21 months, an introductory 0% APR card may cost less than a loan.",
      why: "The savings disappear if the balance isn't repaid before the promo ends. A fixed personal loan is more predictable if you need longer.",
      aprRange: "0% intro, then about 20%–29%",
      amountRange: "Based on credit limit",
      questions: ["How long does the 0% period last?", "What APR applies afterward?", "Is there an annual or transfer fee?"],
      alternatives: ["Personal installment loan", "Dedicated savings plan", "Retailer financing (read deferred-interest terms)"]
    };
  }

  return {
    title: "Compare personal installment loans",
    summary: "A fixed-rate personal loan gives you a lump sum with set monthly payments and a clear payoff date.",
    why: answers.timing === "today" ?
    "Some lenders fund as soon as the next business day. Prequalify with soft credit checks to compare APR, fees, and total cost quickly." :
    "Prequalify with several lenders using soft credit checks, then compare APR, origination fees, and total repayment—not only the monthly payment.",
    aprRange: lowerCredit ? "About 18%–36% APR" : "About 7%–25% APR",
    amountRange: answers.amount === "over-10000" ? "$10,000–$50,000" : "$1,000–$15,000",
    questions: ["What is the APR, including origination fees?", "What is the total repayment amount?", "Are there late or prepayment fees?"],
    alternatives: ["Credit union personal loan", "0% intro APR card for short payoff", "Payment plan directly with the provider"],
    caution: lowerCredit ? highCostCaution : undefined
  };
}