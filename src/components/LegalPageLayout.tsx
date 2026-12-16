import React from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type LegalPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  updated?: string;
  children: React.ReactNode;
};

export function LegalPageLayout({ eyebrow, title, description, updated, children }: LegalPageLayoutProps) {
  return <div className="min-h-screen w-full bg-background font-sans text-ink"><Header /><main>
    <section className="border-b border-line bg-mist px-5 py-14 sm:py-20"><div className="mx-auto max-w-[900px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">{eyebrow}</p><h1 className="mt-4 max-w-[760px] font-heading text-4xl font-extrabold leading-tight tracking-[-0.03em] sm:text-5xl">{title}</h1><p className="mt-5 max-w-[720px] text-[16px] leading-7 text-sub">{description}</p>{updated && <p className="mt-5 text-xs font-semibold uppercase tracking-[0.08em] text-sub">Last updated: {updated}</p>}</div></section>
    <div className="bg-white px-5 py-14 sm:py-20"><article className="mx-auto max-w-[900px] space-y-10 text-[15px] leading-7 text-sub">{children}</article></div>
  </main><Footer /></div>;
}