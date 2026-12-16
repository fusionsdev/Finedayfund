import type { LoanPurpose } from "../utils/loanMatch";

export type GuideKind = "emergency" | "planned";

export type UseCase = {title: string;typicalCost: string;description: string;tips: string[];};

export type LoanGuideContent = {
  kind: GuideKind;
  label: string;
  eyebrow: string;
  heroImage: string;
  heroImageAlt: string;
  heroTitle: string;
  heroDescription: string;
  defaultPurpose: LoanPurpose;
  useCases: UseCase[];
  fitSigns: string[];
  slowSigns: string[];
  avoidSigns: string[];
  faq: Array<{question: string;answer: string;}>;
};

export const loanGuides: Record<GuideKind, LoanGuideContent> = {
  emergency: {
    kind: "emergency",
    label: "Emergency cash",
    eyebrow: "Emergency cash guide",
    heroImage: "/1d1ba6f4-f386-4af0-8ef4-e0b7ded59033.jpg",
    heroImageAlt: "Man reviewing a car repair estimate in an auto shop",
    heroTitle: "Unexpected bill today? Compare fast cash options without the guesswork.",
    heroDescription: "Car broke down, surprise medical bill, or a rent gap? See which borrowing options are fastest, what they really cost, and which safer alternatives to check first.",
    defaultPurpose: "emergency",
    useCases: [
    { title: "Car repairs", typicalCost: "$300–$3,000", description: "Getting back on the road quickly often matters for getting to work.", tips: ["Ask the shop about payment plans", "Get a second written estimate", "Compare next-day funding lenders"] },
    { title: "Medical & dental bills", typicalCost: "$200–$5,000+", description: "Providers often offer options before you need to borrow.", tips: ["Request an itemized bill", "Ask about financial assistance", "Request an interest-free plan"] },
    { title: "Home repairs", typicalCost: "$500–$10,000", description: "Urgent fixes like plumbing, roofing, or heating can't wait.", tips: ["Check homeowner's insurance coverage", "Ask contractors about financing", "Compare personal loan APRs"] },
    { title: "Rent & utility gaps", typicalCost: "$200–$2,000", description: "Short gaps between paychecks can be covered more safely than with payday loans.", tips: ["Ask for a due-date extension", "Contact local assistance programs", "Consider a credit union PAL"] }],

    fitSigns: ["The expense is essential and can't be delayed", "You can fit the monthly payment in your budget", "You've compared at least two or three offers"],
    slowSigns: ["The payment would stretch your budget thin", "Only one lender has offered you terms", "The provider hasn't been asked about a payment plan"],
    avoidSigns: ["APR is in the triple digits", "You're asked to pay a fee before receiving funds", "You'd need to roll over the loan to repay it"],
    faq: [
    { question: "How fast can I get emergency cash?", answer: "Some online lenders fund as soon as the next business day after approval. Credit unions may take a few days, especially for new members. Funding times vary by lender and bank." },
    { question: "Can I get an emergency loan with bad credit?", answer: "Possibly, but expect higher APRs. Credit unions, secured loans, and co-signers can improve your options. Be cautious of lenders that promise approval without reviewing your information." },
    { question: "Are payday loans ever a good idea?", answer: "They are among the most expensive forms of credit. Before considering one, compare credit union PALs, employer advances, provider payment plans, and local assistance programs." }]

  },
  planned: {
    kind: "planned",
    label: "Planned expenses",
    eyebrow: "Planned expense guide",
    heroImage: "/0f898b1e-1a6a-4432-9a00-1793a4ae538f.jpg",
    heroImageAlt: "Couple planning finances together on a tablet at home",
    heroTitle: "Planning a big expense? Borrow on your terms—not in a rush.",
    heroDescription: "Consolidating debt, renovating, or moving? With time on your side, you can compare offers, lower your rate, and choose the term that costs you the least.",
    defaultPurpose: "purchase",
    useCases: [
    { title: "Debt consolidation", typicalCost: "$2,000–$50,000", description: "Combine high-interest balances into one fixed payment.", tips: ["Compare against your current average APR", "Check origination fees", "Avoid new card balances"] },
    { title: "Home improvement", typicalCost: "$2,000–$40,000", description: "Upgrades that add comfort or value to your home.", tips: ["Get multiple contractor quotes", "Compare with home equity options", "Budget a 10–15% buffer"] },
    { title: "Moving & relocation", typicalCost: "$1,000–$8,000", description: "Deposits, movers, and setup costs add up quickly.", tips: ["Ask employers about relocation help", "Price several movers", "Borrow only the gap"] },
    { title: "Major purchases", typicalCost: "$500–$15,000", description: "Appliances, furniture, or equipment you've planned for.", tips: ["Compare 0% intro APR offers", "Read deferred-interest terms", "Consider saving part first"] }],

    fitSigns: ["The total cost is lower than your alternatives", "You've prequalified with several lenders", "The payoff date fits your financial plans"],
    slowSigns: ["A longer term is chosen only for a lower payment", "Fees haven't been included in the comparison", "The purchase could reasonably wait a few months"],
    avoidSigns: ["Deferred interest with an unrealistic payoff window", "Pressure to borrow more than you need", "Offers that hide the APR or total repayment"],
    faq: [
    { question: "How many lenders should I compare?", answer: "Prequalifying with three to five lenders using soft credit checks gives you a realistic view of the rates available to you without affecting your credit score." },
    { question: "Should I pick the lowest monthly payment?", answer: "Not necessarily. Lower payments often come from longer terms, which increase total interest. Compare total repayment cost and choose the shortest term you can comfortably afford." },
    { question: "Can I pay off a personal loan early?", answer: "Many lenders allow early payoff without penalty, which can save interest. Confirm there are no prepayment penalties before you accept an offer." }]

  }
};