import { useState, useEffect } from "react";
export function useScrollSpy(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>("");
  useEffect(() => {
    let ticking = false;
    let rafId: number | null = null;
    const readOffset = () => {
      const first = document.getElementById(sectionIds[0]);
      return first
        ? parseFloat(getComputedStyle(first).scrollMarginTop) || 0
        : 0;
    };
    let offset = readOffset();
    const checkPosition = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      const scrollPosition = atEnd
        ? document.documentElement.scrollHeight
        : window.scrollY + offset;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollPosition >= top - 1) {
            setActiveId(id);
            ticking = false;
            return;
          }
        }
      }
      setActiveId(sectionIds[0] || "");
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(checkPosition);
      }
    };
    const handleResize = () => {
      offset = readOffset();
      handleScroll();
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    checkPosition();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [sectionIds]);
  return activeId;
}
