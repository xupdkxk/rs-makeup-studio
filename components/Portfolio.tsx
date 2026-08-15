"use client";

import Image from "next/image";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { portfolioCategories, siteContent, type PortfolioItem } from "@/data/siteContent";

export function Portfolio() {
  const [category, setCategory] = useState("全部");
  const [selected, setSelected] = useState<PortfolioItem | null>(null);
  const items = category === "全部" ? siteContent.portfolio : siteContent.portfolio.filter((item) => item.category === category);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="portfolio" className="section">
      <div className="site-container">
        <div className="mb-10 text-center">
          <h2 className="section-title">妝髮作品</h2>
        </div>
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 md:flex-wrap md:justify-center" role="group" aria-label="作品分類">
          {portfolioCategories.map((item) => (
            <button className={`filter-button ${category === item ? "active" : ""}`} onClick={() => setCategory(item)} aria-pressed={category === item} key={item}>
              {item}
            </button>
          ))}
        </div>
        {category === "寫真" ? (
          <p className="mx-auto mb-8 max-w-3xl rounded-2xl border border-rose/25 bg-blush px-5 py-4 text-center text-sm leading-7 text-muted">
            本工作室無提供攝影棚，如有拍攝需求需自行安排攝影棚，造型師可另配合到指定地點進行妝髮服務。
          </p>
        ) : null}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <button className="portfolio-card reveal group text-left" onClick={() => setSelected(item)} key={item.id} aria-label={`放大查看：${item.title}`}>
              <span className="relative block aspect-[4/5] overflow-hidden rounded-3xl">
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.035]" />
              </span>
              <span className="mt-4 block text-lg font-semibold">{item.title}</span>
              <span className="mt-1 block text-sm text-muted">{item.category}</span>
            </button>
          ))}
        </div>
      </div>
      {selected ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/85 p-5" role="dialog" aria-modal="true" aria-label={selected.title} onMouseDown={(event) => event.target === event.currentTarget && setSelected(null)}>
          <div className="relative w-full max-w-2xl">
            <button className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white text-ink" onClick={() => setSelected(null)} aria-label="關閉作品圖片">
              <XMarkIcon className="size-6" />
            </button>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-blush">
              <Image src={selected.image} alt={selected.alt} fill sizes="90vw" className="object-cover" />
            </div>
            <p className="mt-4 text-center text-lg text-white">{selected.title}</p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
