import { useState, useEffect } from 'react';
export function useScrollSpy(sectionIds: string[], offset: number = 100): string {
    const [activeId, setActiveId] = useState<string>('');
    useEffect(() => {
        let ticking = false;
        let rafId: number | null = null;
        const checkPosition = () => {
            const scrollPosition = window.scrollY + offset;
            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const id = sectionIds[i];
                const element = document.getElementById(id);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    const top = rect.top + window.scrollY;
                    if (scrollPosition >= top) {
                        setActiveId(id);
                        ticking = false;
                        return;
                    }
                }
            }
            setActiveId(sectionIds[0] || '');
            ticking = false;
        };
        const handleScroll = () => {
            if (!ticking) {
                ticking = true;
                rafId = window.requestAnimationFrame(checkPosition);
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        checkPosition();
        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, [sectionIds, offset]);
    return activeId;
}