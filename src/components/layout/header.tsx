"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandMonogram } from "@/components/experience/brand-mark";
import { SoundBars } from "@/components/experience/sound-bars";
import { siteConfig } from "@/data/site";
import { setSoundEnabled, soundEnabled, soundServerSnapshot, subscribeSound } from "@/lib/ambient-sound";
import {
  experienceControls,
  getExperience,
  getServerExperience,
  openApply,
  subscribeExperience,
} from "@/lib/experience-store";
import { navLinks } from "@/lib/nav-links";
import { cn } from "@/lib/utils";

function useSound() {
  return React.useSyncExternalStore(subscribeSound, soundEnabled, soundServerSnapshot);
}

function SoundToggle({ className }: { className?: string }) {
  const sound = useSound();
  return (
    <button
      type="button"
      aria-pressed={sound}
      aria-label={sound ? "Turn sound off" : "Turn sound on"}
      onClick={() => setSoundEnabled(!sound)}
      className={cn("nav-link inline-flex items-center gap-2", className)}
    >
      <SoundBars on={sound} />
      Sound {sound ? "on" : "off"}
    </button>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      className="fixed inset-0 z-[65] flex flex-col bg-[#05070d]/95 px-6 pt-24 pb-10 backdrop-blur-xl lg:hidden"
    >
      <nav aria-label="Mobile" className="flex flex-1 flex-col gap-2">
        {navLinks.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            aria-current={pathname === link.href ? "page" : undefined}
            className="menu-link"
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className="label-mono text-text-muted mr-4 !text-[0.65rem]">{String(i + 1).padStart(2, "0")}</span>
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            onClose();
            openApply();
          }}
          className="menu-link text-left"
          style={{ "--i": navLinks.length } as React.CSSProperties}
        >
          <span className="label-mono text-text-muted mr-4 !text-[0.65rem]">{String(navLinks.length + 1).padStart(2, "0")}</span>
          <span className="xp-accent">Apply</span>
        </button>
      </nav>
      <div className="flex items-center justify-between">
        <SoundToggle />
        <a href={`mailto:${siteConfig.email}`} className="nav-link">{siteConfig.email}</a>
      </div>
    </div>
  );
}

/** Fixed, transparent top bar in the nuro style: mono links, sound, and home controls. */
function Header() {
  const pathname = usePathname();
  const experience = React.useSyncExternalStore(subscribeExperience, getExperience, getServerExperience);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isHome = pathname === "/";
  const hidden = isHome && experience.phase !== "film";
  const showControls = isHome && experience.phase === "film";

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-[70] transition-opacity duration-700",
        hidden && "pointer-events-none opacity-0"
      )}
    >
      <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:h-[4.5rem] lg:px-14">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="flex items-center">
          <BrandMonogram />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className="nav-link"
              >
                {link.label}
              </Link>
            );
          })}
          <button type="button" onClick={openApply} className="nav-link nav-apply">
            Apply
          </button>
          <SoundToggle />
          {showControls && !experience.finished ? (
            <>
              <button type="button" onClick={() => experienceControls()?.togglePause()} className="nav-link">
                {experience.paused ? "Play" : "Pause"}
              </button>
              <button type="button" onClick={() => experienceControls()?.skip()} className="nav-link">
                Skip
              </button>
            </>
          ) : null}
        </nav>

        <div className="flex items-center gap-5 lg:hidden">
          {showControls && !experience.finished ? (
            <button type="button" onClick={() => experienceControls()?.togglePause()} className="nav-link">
              {experience.paused ? "Play" : "Pause"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="nav-link relative z-[80]"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

export { Header };
