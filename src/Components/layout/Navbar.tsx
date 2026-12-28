import { features } from "@/config/features";
import React, { useState, useEffect, useRef } from "react";
import { Terminal, FileText, Menu, X, Sun, Moon } from "lucide-react";
import { candidateProfile, resume } from "@/data/profile";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Button } from "@/Components/common/Button";
import { useTheme } from "@/hooks/useTheme";
import { CommandPalette } from "@/features/commands/CommandPalette";
import { navigation } from "@/data/navigation";

const NAV_ITEMS = navigation.map((item) => ({ href: `#${item.id}`, ...item }));
const NAV_SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();
  const activeSection = useScrollSpy(NAV_SECTION_IDS, 140);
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
      <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-5xl rounded-2xl bg-surface/90 backdrop-blur-xl border border-line shadow-2xl transition-all duration-300">
        <div className="px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <a
            href={features.hero ? "#hero" : "#main-content"}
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
              <span className="hidden sm:inline-block ml-1.5 text-[11px] font-mono text-ink-3">
                / SWE<span className="sr-only"> Home</span>
              </span>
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
                  className={`px-2 py-1.5 rounded-lg text-xs lg:text-sm font-medium transition-all ${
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
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-8 h-8 rounded-lg border border-line bg-surface text-ink-2 hover:text-cream hover:border-cream/50 transition-all cursor-pointer"
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
            >
              {theme === "dark" ? (
                <Moon size={15} className="transition-transform duration-200" />
              ) : (
                <Sun
                  size={15}
                  className="transition-transform duration-200 text-amber-500"
                />
              )}
            </button>

            {features.commandPalette && (
              <CommandPalette onOpen={handleNavClick} />
            )}

            <Button
              href={resume.href}
              download={resume.filename}
              variant="secondary"
              size="sm"
              icon={<FileText size={14} />}
              className="hidden sm:inline-flex text-xs"
            >
              Resume
            </Button>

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
          <div
            id="mobile-navigation"
            role="navigation"
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-line p-4 sm:p-5 flex flex-col gap-3 bg-surface/98 rounded-b-2xl animate-modal-slide max-h-[calc(100vh-5rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-baseline justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? "text-ink bg-surface-2 font-semibold"
                        : "text-ink-2 hover:text-cream hover:bg-surface-2/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-mono text-ink-3">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-line flex flex-col gap-2">
              <Button
                href={resume.href}
                download={resume.filename}
                variant="primary"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                icon={<FileText size={16} />}
                className="w-full justify-center text-xs"
              >
                Download Resume (PDF)
              </Button>
            </div>
          </div>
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
};
