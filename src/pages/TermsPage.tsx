import React from "react";
import { LegalPageLayout } from "../components/LegalPageLayout";

export function TermsPage() {
  return <LegalPageLayout eyebrow="Terms of use" title="Terms for using FinedayFunding." description="By using this website, you agree to use its content as general education—not as individual financial, credit, insurance, or legal advice." updated="November 27, 2026">
    <TermsSection title="Educational use only">FinedayFunding provides general information about cash loan types, typical costs, warning signs, questions to ask, and broad borrowing alternatives. Content is not a loan offer, credit decision, rate quote, financing recommendation, or substitute for a licensed professional who can evaluate your circumstances.</TermsSection>
    <TermsSection title="Urgent financial situations">Do not use this site as the sole basis for urgent financial decisions. If you are facing eviction, utility shutoff, collections, or other serious hardship, contact your lender, service provider, a nonprofit credit counselor, or a qualified professional promptly.</TermsSection>
    <TermsSection title="No financial product or approval">We are not a lender, broker, insurance producer, financial adviser, or payment-plan provider. We do not accept applications, make credit decisions, guarantee approval, quote rates, or recommend a specific provider. Availability, eligibility, rates, fees, and terms are determined by lenders or third parties.</TermsSection>
    <TermsSection title="Estimates and accuracy">Rate ranges, cost ranges, calculator results, and examples are broad educational context. Actual rates and terms vary by lender, state, credit profile, income, loan amount, and term. We work to keep information useful but do not warrant that every statement is complete, current, or appropriate for an individual situation.</TermsSection>
    <TermsSection title="Third-party services and links">Any reference or future link to a lender, credit union, nonprofit, financing provider, or other third party does not imply endorsement or guarantee. Third parties operate under their own terms and privacy policies. Review their disclosures before providing information or accepting terms.</TermsSection>
    <TermsSection title="Acceptable use">You may use this site for personal, lawful, noncommercial educational purposes. Do not interfere with site operation, attempt unauthorized access, misrepresent site content, scrape it at disruptive volume, or use it to provide misleading financial claims.</TermsSection>
    <TermsSection title="Limitation of responsibility">To the extent permitted by law, FinedayFunding is not responsible for decisions, losses, delays, financing outcomes, or damages arising from reliance on general site information or third-party services. Some jurisdictions do not allow certain limitations, so these terms apply only to the extent permitted.</TermsSection>
    <TermsSection title="Changes and contact">We may update the site and these terms. Continued use after an update means you accept the revised terms. Questions may be sent to <a className="font-semibold text-brand-dark underline" href="mailto:contact@finedayfunding.com">contact@finedayfunding.com</a>.</TermsSection>
  </LegalPageLayout>;
}

function TermsSection({ title, children }: {title: string;children: React.ReactNode;}) {
  return <section><h2 className="font-heading text-2xl font-extrabold tracking-[-0.02em] text-ink">{title}</h2><p className="mt-3">{children}</p></section>;
}