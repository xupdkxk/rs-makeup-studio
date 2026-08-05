"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { siteContent } from "@/data/siteContent";

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-rose/10 bg-canvas/90 backdrop-blur-xl">
    <div className="site-container flex h-16 items-center justify-between lg:h-20">
      <a href="#main" className="font-serif text-lg tracking-wide text-ink sm:text-xl" aria-label="RS Makeup Studio 首頁">RS Makeup Studio</a>
      <nav className="hidden items-center gap-7 lg:flex" aria-label="主要導覽">
        {siteContent.nav.map(([label, href]) => <a className="nav-link" href={href} key={href}>{label}</a>)}
      </nav>
      <button className="grid size-11 place-items-center rounded-full text-ink hover:bg-blush lg:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "關閉選單" : "開啟選單"}>
        {open ? <XMarkIcon className="size-6" /> : <Bars3Icon className="size-6" />}
      </button>
    </div>
    {open ? <nav id="mobile-menu" className="border-t border-rose/10 bg-canvas px-5 py-4 lg:hidden" aria-label="手機導覽">
      {siteContent.nav.map(([label, href]) => <a className="block rounded-xl px-4 py-3 text-base font-medium hover:bg-blush" href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav> : null}
  </header>;
}
