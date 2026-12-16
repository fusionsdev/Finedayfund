export type LoanType = {
  id: string;
  title: string;
  bestFor: string;
  description: string;
  aprRange: string;
  amountRange: string;
  term: string;
  caution?: boolean;
};

export type QuestionGroup = {
  title: string;
  description: string;
  questions: Array<{question: string;answer: string;}>;
};

export const loanTypes: LoanType[] = [
{ id: "installment", title: "Personal installment loans", bestFor: "Most cash needs", description: "A lump sum repaid in fixed monthly payments. Many online lenders and banks let you prequalify with a soft credit check.", aprRange: "6%–36% APR", amountRange: "$1,000–$50,000", term: "12–84 months" },
{ id: "credit-union", title: "Credit union small-dollar loans", bestFor: "Smaller, fast needs", description: "Payday Alternative Loans (PALs) from federal credit unions offer short terms with an APR cap well below payday lenders.", aprRange: "Up to 28% APR", amountRange: "$200–$2,000", term: "1–12 months" },
{ id: "card", title: "0% intro APR credit cards", bestFor: "Short planned payoff", description: "Can cost nothing in interest if the full balance is repaid before the promotional period ends.", aprRange: "0% intro, then ~20–29%", amountRange: "Based on credit limit", term: "12–21 month promo" },
{ id: "consolidation", title: "Debt consolidation loans", bestFor: "Multiple balances", description: "Combine high-interest debts into one fixed payment—worth it only if the new total cost is lower.", aprRange: "7%–36% APR", amountRange: "$2,000–$50,000", term: "24–84 months" },
{ id: "high-cost", title: "Payday & car-title loans", bestFor: "Use extreme caution", description: "Fast, but very expensive. Short due dates and rollovers can trap borrowers in repeat fees.", aprRange: "Often 300%+ APR", amountRange: "$100–$1,000", term: "2–4 weeks", caution: true }];


export const borrowingAlternatives = [
{ title: "Provider payment plans", text: "Hospitals, repair shops, and utilities often split bills into interest-free installments." },
{ title: "Employer paycheck advances", text: "Some employers offer early access to earned wages at little or no cost." },
{ title: "Hardship programs", text: "Lenders, landlords, and utilities may pause or reduce payments during a hardship." },
{ title: "Local assistance", text: "Nonprofits and community programs can help with rent, utilities, and essentials." }];


export const loanRedFlags = [
"A monthly payment is shown without the APR, fees, or total repayment cost",
"“Guaranteed approval” is promised before any review of your information",
"You're asked to pay an upfront fee before receiving loan funds",
"You feel pressured to sign today or to roll over an existing loan"];


export const questionGroups: QuestionGroup[] = [
{
  title: "Before you borrow",
  description: "Know your numbers before comparing offers.",
  questions: [
  { question: "How much should I borrow?", answer: "Borrow only what you need to cover the expense. Origination fees are often taken from the loan amount, so check whether the funds you receive will still cover the full cost." },
  { question: "Will checking rates hurt my credit score?", answer: "Prequalification usually uses a soft credit inquiry, which does not affect your score. A formal application typically triggers a hard inquiry that can lower your score slightly for a short time." },
  { question: "What do lenders usually look at?", answer: "Lenders commonly review credit history, income, existing debts (debt-to-income ratio), and employment. Requirements vary by lender." }]

},
{
  title: "Understanding the offer",
  description: "Compare the total cost—not just the monthly payment.",
  questions: [
  { question: "What's the difference between interest rate and APR?", answer: "The interest rate is the cost of borrowing the principal. APR includes the interest rate plus certain fees, such as origination fees, so it's the better number for comparing offers." },
  { question: "Is a longer term always better?", answer: "A longer term lowers the monthly payment but usually increases the total interest you pay. Use the calculator to compare the total cost of different terms." },
  { question: "What fees should I look for?", answer: "Check for origination fees, late-payment fees, returned-payment fees, and prepayment penalties. Ask for every fee in writing before you accept." }]

},
{
  title: "Protecting yourself",
  description: "Spot risky offers and know your options.",
  questions: [
  { question: "Does FinedayFunding provide or approve loans?", answer: "No. FinedayFunding is an independent educational guide. We do not lend money, accept applications, run credit checks, or make credit decisions. Lenders determine eligibility, rates, fees, and terms." },
  { question: "How can I tell if a lender is legitimate?", answer: "Legitimate lenders disclose APR and fees before you sign, are registered in your state, and never ask for upfront payment to release funds. You can check complaints with the CFPB and your state regulator." },
  { question: "What if I can't get approved?", answer: "Ask about provider payment plans, credit union options, a co-signer, hardship programs, or free nonprofit credit counseling. Avoid rolling over high-cost short-term loans." }]

}];