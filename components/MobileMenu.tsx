"use client";

// Mobile menu. Button: Figma 50:25. Open menu: Figma 54:22
// ("Home — Mobile · Menu (open)"). Only used below 768px.
//
// "use client" makes this a Client Component: it runs in the browser because
// it needs state (open / closed) and reacts to clicks and keys.
//
// The open menu is a native <dialog> shown with showModal(). As a modal the
// browser does the hard parts for us: focus stays inside the menu, Escape
// closes it, the page behind can't be clicked, and focus returns to the
// menu button when it closes.

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CairoTime } from "@/components/CairoTime";
import { ResumeWithCat } from "@/components/ResumeWithCat";
import { Signature } from "@/components/Signature";
import { Pill } from "@/components/ui/Pill";
import { emailAddress, links } from "@/lib/links";

type NavLink = { label: string; href: string };

const elsewhere = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "Behance", href: links.behance },
  { label: "Dribbble", href: links.dribbble },
];

// Clouds from the Figma frame (390px wide), placed like the hero clouds.
const clouds = [
  { src: "/images/hero/menu-cloud-1.svg", w: 264, h: 114, left: -102, top: 188 },
  { src: "/images/hero/menu-cloud-2.svg", w: 244, h: 104, left: 218, top: 98 },
  { src: "/images/hero/menu-cloud-3.svg", w: 304, h: 124, left: 148, top: 538 },
];

const iconProps = { strokeWidth: 1.5, absoluteStrokeWidth: true } as const;

export function MobileMenu({ links: navLinks }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Open / close the dialog when `open` changes, and stop the page behind
  // from scrolling while it's open. On open, focus starts on the close
  // button, so one tap or Enter closes it again.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // The dialog can close without us (Escape, the phone's back gesture).
  // Listen for the browser's own "close" event to keep state in sync and
  // unlock page scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setOpen(false);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // If the screen grows past the mobile size while open, close the menu.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Close right away (not on React's next render). The "close" listener
  // above then updates state and unlocks scrolling.
  function closeNow() {
    dialogRef.current?.close();
  }

  // In-page link: close the menu, unlock page scrolling, and only then
  // scroll. Closing a dialog moves focus back to the menu button at the top
  // of the page, and the dialog's own "close" event (which unlocks scrolling)
  // arrives a moment later; a scroll started before either of those can be
  // cancelled or ignored (most often right after the page loads). So we
  // unlock scrolling ourselves, right now, and wait two frames, so the browser
  // has finished closing and re-laying out the page, before scrolling.
  //
  // Smooth scrolling here is plain CSS (`scroll-behavior: smooth` in
  // globals.css), not a library, so there is nothing to wait for to start up.
  function goTo(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    // A link to another page (like "/#work" from a case study): just close
    // the menu and let the browser go there.
    if (!href.startsWith("#")) {
      closeNow();
      return;
    }
    event.preventDefault();
    document.documentElement.style.overflow = "";
    closeNow();
    setOpen(false);

    const scrollToTarget = () => document.querySelector(href)?.scrollIntoView();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (!document.querySelector(href)) {
          location.hash = href; // let the browser try
          return;
        }
        scrollToTarget();
        history.pushState(null, "", href);
        // Images and fonts still loading right after page load can move the
        // section while the smooth scroll runs, so it would end a little off.
        // When the scroll has settled, correct it once if it missed.
        window.setTimeout(() => {
          const top = document.querySelector(href)?.getBoundingClientRect().top;
          if (top !== undefined && Math.abs(top) > 8) scrollToTarget();
        }, 900);
      }),
    );
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        // pressable: lift / press states shared with the pills (globals.css).
        // Same height as the mobile Resume pill next to it, built the same
        // way (18px content + 8px padding + 1.5px border), so any pixel
        // rounding on a screen affects both equally.
        className="pressable flex p-2 items-center justify-center rounded-pill border-[1.5px] border-ink bg-surface text-ink hover:bg-sky-mid active:bg-sky-mid"
      >
        <Menu aria-hidden="true" size={18} {...iconProps} />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-linear-to-b from-sky-top via-sky-mid via-55% to-sky-bottom p-0 text-ink backdrop:bg-transparent"
      >
        {clouds.map((cloud) => (
          <Image
            key={cloud.src}
            src={cloud.src}
            alt=""
            aria-hidden="true"
            width={cloud.w}
            height={cloud.h}
            className="pointer-events-none absolute h-auto max-w-none select-none"
            style={{
              left: `${(cloud.left / 390) * 100}%`,
              top: cloud.top,
              width: `${(cloud.w / 390) * 100}%`,
            }}
          />
        ))}

        {/* Content: nav row at the top, links in the middle, contact at the
            bottom. Scrolls on very short screens instead of overlapping. */}
        <div className="relative flex h-full flex-col justify-between gap-10 overflow-y-auto px-5 pt-9 pb-8">
          {/* Same row as the page header, with a dark close button */}
          <div className="flex items-center justify-between">
            <Signature />
            <div className="flex items-center gap-2">
              <ResumeWithCat />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={closeNow}
                className="pressable flex p-2 items-center justify-center rounded-pill border-[1.5px] border-ink bg-ink text-white hover:bg-brand-strong active:bg-brand-strong"
              >
                <X aria-hidden="true" size={18} {...iconProps} />
              </button>
            </div>
          </div>

          <nav aria-label="Sections">
            <ol>
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className="border-b border-ink/12 first:border-t"
                >
                  <a
                    href={link.href}
                    onClick={(event) => goTo(event, link.href)}
                    className="flex items-center justify-between py-[18px]"
                  >
                    {/* Underline sits under the word only (not the number),
                        but tapping/hovering anywhere on the row draws it. */}
                    <span className="hover-underline font-display text-5xl leading-none font-semibold tracking-[-0.035em] [--underline-offset:6px]">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[13px] text-muted"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <p className="text-sm leading-[18px] text-muted">Elsewhere</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {elsewhere.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-underline flex items-center gap-1 text-base leading-[21px] font-medium text-ink"
                    >
                      {item.label}
                      <ArrowUpRight aria-hidden="true" size={16} {...iconProps} />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <Pill
              href={links.email}
              variant="primary"
              size="hero"
              arrow
              className="w-full justify-center"
            >
              {emailAddress}
            </Pill>

            <div className="flex justify-between font-mono text-[12.5px] leading-4 text-muted">
              <span>Cairo, Egypt</span>
              <CairoTime />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
