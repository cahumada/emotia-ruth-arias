"use client";

import { useEffect, useRef, useState } from "react";
import { externalLinks } from "@/lib/external-links";
import { DesignImage } from "@/features/home/DesignImage";
import { HomeButton } from "@/features/home/HomeButton";
import { homeImages } from "@/features/home/home-images";
import { homeIds } from "@/features/home/home-ids";
import { homeChrome, homeNav } from "@/features/home/messages";
import { useIsHydrated } from "@/lib/use-is-hydrated";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const isHydrated = useIsHydrated();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      setIsOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header>
      <div className="wrap navbar">
        <a className="wordmark" href={`#${homeIds.inicio}`}>
          <DesignImage
            alt={homeChrome.brandAlt}
            className="brand-signature"
            height={homeImages.brandSignature.height}
            priority
            src={homeImages.brandSignature.src}
            width={homeImages.brandSignature.width}
          />
          <span>{homeChrome.role}</span>
        </a>
        <button
          id="menu"
          ref={menuButtonRef}
          type="button"
          className="menu"
          aria-controls="nav"
          aria-expanded={isOpen}
          data-hydrated={isHydrated ? "true" : "false"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? homeChrome.menuClose : homeChrome.menuOpen}
        </button>
        <nav id="nav" aria-label={homeChrome.navLabel} className={isOpen ? "nav open" : "nav"}>
          {homeNav.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <HomeButton href={externalLinks.booking} opensInNewTab onClick={closeMenu}>
            {homeChrome.book}
          </HomeButton>
        </nav>
      </div>
    </header>
  );
}
