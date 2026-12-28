import { features } from "@/config/features";
import { useState, useEffect, useRef } from "react";
import { Terminal, Menu, X } from "lucide-react";
import { candidateProfile } from "@/data/profile";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ResumeButton } from "@/components/common/ResumeButton";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { CommandPalette } from "@/features/commands/CommandPalette";
import { navigation } from "@/data/navigation";

import { currentProject, homeLink } from "@/utils/projectUrl";
const NAV_ITEMS = navigation.map((item) => ({
  href: homeLink(item.id),
  ...item,
}));
const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const section = useScrollSpy(NAV_SECTION_IDS);
  const activeSection = currentProject ? "projects" : section;
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);
  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };
  return (
    <>
      <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl rounded-2xl bg-surface/90 backdrop-blur-xl border border-line shadow-2xl transition duration-300">
        <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <a
            href={homeLink(features.hero ? "hero" : "main-content")}
            className="flex items-center gap-2.5 group focus-visible:outline-2"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-line flex items-center justify-center text-cream group-hover:border-cream transition-colors">
              <Terminal size={17} />
            </div>
            <div className="flex items-baseline whitespace-nowrap">
              <span className="font-bold text-ink text-base tracking-tight group-hover:text-cream transition-colors">
                {candidateProfile.name.split(" ")[0]}
                <span className="text-cream">.</span>
              </span>
              <span className="sr-only"> Home</span>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-1 sm:gap-1.5 lg:gap-1"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-2 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition ${
                    isActive
                      ? "text-ink bg-surface-2 font-semibold shadow-inner"
                      : "text-ink-2 hover:text-cream hover:bg-surface-2/60"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle />

            {features.commandPalette && (
              <CommandPalette onOpen={handleNavClick} />
            )}

            <ResumeButton placement="navbar" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-ink-2 hover:text-cream rounded-lg bg-surface border border-line hover:bg-surface-2 transition-colors cursor-pointer"
              ref={menuButton}
              aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <MobileMenu
            items={NAV_ITEMS}
            activeSection={activeSection}
            onClose={handleNavClick}
          />
        )}
      </header>

      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-bg/80 backdrop-blur-sm animate-modal-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
