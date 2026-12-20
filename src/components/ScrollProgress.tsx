"use client";

import { useEffect, useState } from "react";

export interface ChapterItem {
  id: string;
  label: string;
}

export function ScrollProgress({ chapters }: { chapters: ChapterItem[] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id || "hero");

  useEffect(() => {
    const updateScrollVar = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      h.style.setProperty("--ve-scroll-p", String(p));
    };

    updateScrollVar();
    window.addEventListener("scroll", updateScrollVar, { passive: true });
    window.addEventListener("resize", updateScrollVar, { passive: true });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) sectionObserver.observe(el);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ve-in");
            entry.target.classList.remove("ve-wait");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".ve-reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
        el.classList.add("ve-wait");
        revealObserver.observe(el);
      }
    });

    return () => {
      window.removeEventListener("scroll", updateScrollVar);
      window.removeEventListener("resize", updateScrollVar);
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [chapters]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <nav
        aria-label="Page chapters"
        className="hidden xl:flex fixed end-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-2.5 p-2 rounded-full bg-[#071B4D]/45 backdrop-blur-md border border-white/15"
      >
        {chapters.map((ch) => {
          const active = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              title={ch.label}
              aria-label={ch.label}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                active
                  ? "bg-amber-300 scale-125 shadow-[0_0_10px_rgba(255,200,61,0.85)]"
                  : "bg-white/40 hover:bg-white/80"
              }`}
            />
          );
        })}
      </nav>
    </>
  );
}
