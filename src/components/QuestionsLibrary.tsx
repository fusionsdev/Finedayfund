import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { questionGroups, type QuestionGroup } from "../data/loanEducation";

type QuestionsLibraryProps = {
  extraQuestions?: Array<{question: string;answer: string;}>;
  topicLabel?: string;
};

export function QuestionsLibrary({ extraQuestions = [], topicLabel = "Topic" }: QuestionsLibraryProps) {
  const groups: QuestionGroup[] = extraQuestions.length > 0 ? [{ title: `${topicLabel} questions`, description: "Answers specific to this situation.", questions: extraQuestions }, ...questionGroups] : questionGroups;
  const [activeGroup, setActiveGroup] = useState(0);

  return <section id="questions" className="scroll-mt-28 bg-white px-5 py-20 sm:py-24">
    <div className="mx-auto max-w-[1120px]"><div className="max-w-[640px]"><p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">Frequently asked questions</p><h2 className="mt-3 font-heading text-[34px] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[40px]">Straight answers about borrowing cash.</h2><p className="mt-4 text-[16px] leading-7 text-sub">Understand credit checks, APR, fees, and how to protect yourself before you accept any offer.</p></div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[.36fr_.64fr]"><div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">{groups.map((group, index) => <button key={group.title} type="button" onClick={() => setActiveGroup(index)} className={`min-w-max rounded-xl border-2 px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:min-w-0 ${activeGroup === index ? "border-brand bg-brand-soft text-ink" : "border-line bg-white text-sub hover:border-brand-line"}`}><span className="block text-sm font-bold">{group.title}</span><span className="mt-1 hidden text-xs leading-5 lg:block">{group.description}</span></button>)}</div>
        <div className="divide-y divide-line border-y border-line">{groups[activeGroup].questions.map((faq) => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">{faq.question}<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist text-brand-dark transition group-open:rotate-180 group-open:bg-brand group-open:text-white"><ChevronDown className="h-4 w-4" /></span></summary><p className="max-w-[690px] pt-3 text-[15px] leading-6 text-sub">{faq.answer}</p></details>)}</div></div>
    </div>
  </section>;
}