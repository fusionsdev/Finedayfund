import React from "react";
import { BookOpenCheck, HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import { InlineCtaBanner } from "../components/ConversionSections";
import { LegalPageLayout } from "../components/LegalPageLayout";

const principles = [
{ icon: BookOpenCheck, title: "Education before decisions", text: "We explain loan types, cost factors, and useful questions so borrowers can have more informed conversations with lenders and service providers." },
{ icon: HeartHandshake, title: "Safer options first", text: "We highlight payment plans, credit union programs, and assistance resources before higher-cost borrowing." },
{ icon: Scale, title: "Clear financial boundaries", text: "We do not provide loans, insurance, credit decisions, financial advice, or guaranteed payment outcomes." },
{ icon: ShieldCheck, title: "No hidden commercial relationship", text: "We currently use no affiliate links, lead-generation forms, sponsored rankings, or commissions from lenders or payment providers." }];


export function AboutPage() {
  return <LegalPageLayout eyebrow="About FinedayFunding" title="Helping people borrow smarter when cash is tight." description="FinedayFunding is an independent educational resource for people comparing cash loan options in the United States.">
    <section><h2 className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-ink">Our purpose</h2><p className="mt-3">Financial decisions can feel difficult when an unexpected expense and time pressure arrive together. We organize general information about common loan types, typical costs, warning signs, and safer alternatives so users can prepare before talking to a lender.</p></section>
    <section className="grid gap-4 sm:grid-cols-2">{principles.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-line bg-mist p-6"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark"><Icon className="h-5 w-5" /></span><h2 className="mt-5 font-heading text-xl font-extrabold text-ink">{title}</h2><p className="mt-2 text-sm leading-6">{text}</p></div>)}</section>
    <InlineCtaBanner title="See how it works for your situation" text="Try the free loan option finder—four questions, no personal details, no credit check." cta="Try the free finder" />
    <section className="rounded-2xl border border-line bg-mist p-6"><h2 className="font-heading text-2xl font-extrabold text-ink">What this site cannot do</h2><p className="mt-3">We cannot review your finances, check your credit, recommend an individual lender, predict an exact rate, approve financing, or replace professional financial advice. If you are facing serious financial hardship, consider contacting a nonprofit credit counselor.</p></section>
  </LegalPageLayout>;
}