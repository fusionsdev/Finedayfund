import React from "react";
import { ArrowRight, CalendarRange, Compass, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

const destinations = [
{ to: "/#match", icon: Compass, title: "Loan option finder", text: "Answer 4 questions in about 60 seconds." },
{ to: "/emergency-cash", icon: Zap, title: "Emergency cash guide", text: "Fast options for urgent expenses." },
{ to: "/planned-expenses", icon: CalendarRange, title: "Planned expenses guide", text: "Lower your total borrowing cost." }];


export function NotFoundPage() {
  return <div className="min-h-screen w-full bg-background font-sans text-ink"><Header /><main className="bg-mist px-5 py-20 sm:py-28">
    <div className="mx-auto max-w-[760px] text-center">
      <p className="font-heading text-[80px] font-extrabold leading-none tracking-[-0.04em] text-brand sm:text-[110px]">404</p>
      <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">This page isn't available.</h1>
      <p className="mx-auto mt-4 max-w-md text-[16px] leading-7 text-sub">The link may be outdated or mistyped. Here are the most helpful places to continue.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(14,159,110,0.28)] transition hover:bg-brand-dark">Back to homepage <ArrowRight className="h-4 w-4" /></Link>
    </div>
    <ul className="mx-auto mt-14 grid max-w-[960px] gap-4 md:grid-cols-3">{destinations.map(({ to, icon: Icon, title, text }) => <li key={to}><Link to={to} className="flex h-full flex-col rounded-[20px] border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(15,42,36,0.08)]"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand-dark"><Icon className="h-5 w-5" /></span><span className="mt-5 font-heading text-lg font-extrabold">{title}</span><span className="mt-1 text-sm leading-6 text-sub">{text}</span></Link></li>)}</ul>
  </main><Footer /></div>;
}