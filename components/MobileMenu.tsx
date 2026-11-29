"use client";

// Mobile menu (Figma: "Menu button", node 50:25). Only shown below 768px.
//
// "use client" makes this a Client Component: it runs in the browser because
// it needs state (open / closed) and reacts to clicks and keys. Everything
// else in the header stays a Server Component (plain HTML, no JavaScript).
//
// The open panel isn't designed in Figma yet: it's a calm white card under
// the header with the three in-page links.

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type NavLink = { label: string; href: string };

export function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // While open: Escape closes it (focus goes back to the button), and a tap
  // anywhere outside the menu closes it too.
  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const Icon = open ? X : Menu;

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="flex size-[39px] items-center justify-center rounded-pill border-[1.5px] border-ink bg-surface text-ink transition-colors duration-200 hover:bg-line"
      >
        <Icon aria-hidden="true" size={18} strokeWidth={1.5} absoluteStrokeWidth />
      </button>

      <div
        ref={panelRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-5 top-full mt-3 rounded-card border-[1.5px] border-ink bg-surface p-2 shadow-[0_12px_40px_-12px_rgb(14_26_43/0.25)]"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-[20px] px-4 py-3.5 text-[17px] leading-6 font-medium text-ink transition-colors hover:bg-sky-mid"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
