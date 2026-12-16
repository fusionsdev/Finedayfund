import React from "react";
import { Mail, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { formatCurrency, representativeExample as ex } from "../utils/loanMath";

const footerLinks = [
{ label: "About", to: "/about" },
{ label: "Contact", to: "/contact" },
{ label: "Privacy", to: "/privacy" },
{ label: "Terms", to: "/terms" }];


export function Footer() {
  return <footer className="bg-ink px-5 pb-28 pt-14 text-white sm:pb-14">
    <div className="mx-auto max-w-[1120px]">
      <div className="grid gap-10 md:grid-cols-[1.15fr_.85fr]">
        <div><Logo inverted /><p className="mt-4 max-w-xl text-sm leading-6 text-[#c4d6cf]">Independent educational guidance for understanding cash loan options, borrowing costs, and safer alternatives. We are not a lender, broker, loan provider, or financial adviser, and we do not make credit decisions.</p></div>
        <div className="md:justify-self-end"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#7fdcb5]">Trust & information</p><nav className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold" aria-label="Footer navigation">{footerLinks.map((link) => <Link key={link.to} to={link.to} className="text-white transition hover:text-[#7fdcb5]">{link.label}</Link>)}</nav><a href="mailto:contact@finedayfunding.com" className="mt-5 inline-flex items-center gap-2 text-sm text-[#c4d6cf] transition hover:text-white"><Mail className="h-4 w-4" />contact@finedayfunding.com</a></div>
      </div>
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 text-xs leading-5 text-[#b5c9c1]"><p><strong className="text-white">Educational APR disclosure:</strong> Typical personal loan APRs range from about 6% to 36%, with repayment terms from 12 to 84 months, depending on the lender and the borrower's credit profile. <strong className="text-white">Representative example:</strong> a {formatCurrency(ex.amount)} loan at {ex.apr}% APR repaid over {ex.months} months would have monthly payments of about {formatCurrency(ex.payment, 2)}, for a total repayment of {formatCurrency(ex.total, 2)}. This example is for illustration only and is not an offer. FinedayFunding does not offer loans; actual rates, fees, and terms are set by lenders.</p></div>
      <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs leading-5 text-[#9fb6ad] md:flex-row md:items-center md:justify-between"><p>© {new Date().getFullYear()} FinedayFunding · finedayfunding.com · Educational use only.</p><p className="flex max-w-2xl items-start gap-2 md:text-right"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7fdcb5]" />No loans, lead generation, affiliate commissions, analytics cookies, or advertising trackers are used on this site.</p></div>
    </div>
  </footer>;
}