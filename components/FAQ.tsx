"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { siteContent } from "@/data/siteContent";

export function FAQ() { const [open, setOpen] = useState<number | null>(0); return <section id="faq" className="section"><div className="site-container max-w-4xl"><div className="mb-10 text-center"><h2 className="section-title">預約須知</h2><p className="mt-4 text-muted">預約前常見問題，最終細節以 LINE 確認內容為準。</p></div><div className="space-y-3">{siteContent.faqs.map(([question, answer], index) => { const active = open === index; return <div className="reveal overflow-hidden rounded-2xl border border-rose/20 bg-white" key={question}><h3><button className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold" onClick={() => setOpen(active ? null : index)} aria-expanded={active} aria-controls={`faq-${index}`}>{question}<ChevronDownIcon className={`size-5 shrink-0 transition ${active ? "rotate-180" : ""}`} /></button></h3><div id={`faq-${index}`} className={active ? "block" : "hidden"}><p className="px-5 pb-5 leading-8 text-muted">{answer}</p></div></div>})}</div></div></section> }
