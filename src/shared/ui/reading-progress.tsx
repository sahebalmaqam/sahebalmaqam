"use client"

import * as React from "react"
import { cn } from "@/shared/lib/utils"

function ReadingProgressBar({ className }: { className?: string }) {
  const barRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!barRef.current) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        barRef.current.style.width = `${pct}%`;
        barRef.current.setAttribute('aria-valuenow', String(Math.round(pct)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(rafId); };
  }, []);

  return (
    <div
      ref={barRef}
      className={cn("fixed top-0 start-0 z-[60] h-[3px] w-full bg-gradient-to-r rtl:bg-gradient-to-l from-purple-500 to-amber-500 transition-[width] duration-100", className)}
      role="progressbar"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="تقدم القراءة"
    />
  );
}

export { ReadingProgressBar }
