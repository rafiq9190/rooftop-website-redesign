"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import { primaryNav } from "./nav";

export function SiteHeader({ phone, phoneHref, hours }: { phone: string; phoneHref: string; hours: string }) {
  const pathname = usePathname();
  // Menu is "open for a path": navigating away closes it without an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenFor((typeof v === "function" ? v(open) : v) ? pathname : null);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenFor(null); buttonRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="on-dark bg-navy-950 text-[15px] text-mist">
        <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
          <span className="hidden sm:inline">Serving Greater Austin, from Round Rock to Kyle · {hours}</span>
          <span className="sm:hidden">Greater Austin · {hours}</span>
          <span className="hidden items-center gap-6 md:flex">
            <a href={phoneHref} className="font-bold text-white no-underline hover:underline">Call {phone}</a>
            <Link href="/estimate" className="font-bold text-chartreuse-400 no-underline hover:underline">Free estimates →</Link>
          </span>
        </div>
      </div>
      <header className={`sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur transition-shadow duration-200 ${scrolled ? "shadow-md" : ""}`}>
        <div className="container-site flex h-16 items-center justify-between gap-6 md:h-[84px]">
          <Wordmark />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 font-display text-[15px] font-semibold">
              {primaryNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined}
                      className={`inline-block py-2.5 no-underline decoration-chartreuse-500 decoration-[3px] underline-offset-[10px] hover:underline ${active ? "underline" : ""}`}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/estimate" className="btn-primary hidden px-5 text-[15px] sm:inline-flex">Request Free Estimate</Link>
            <a href={phoneHref} className="flex size-12 items-center justify-center rounded-full text-navy-900 lg:hidden" aria-label={`Call ${phone}`}><PhoneIcon size={22} /></a>
            <button ref={buttonRef} type="button" className="flex size-12 items-center justify-center lg:hidden"
              aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-menu" ref={menuRef} className="on-dark fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-navy-900 text-white lg:hidden">
            <nav aria-label="Mobile" className="container-site flex flex-col py-6">
              {primaryNav.map((item) => (
                <Link key={item.href} href={item.href} className="flex min-h-14 items-center border-b border-navy-line font-display text-xl font-bold text-white no-underline">{item.label}</Link>
              ))}
              <Link href="/estimate" className="btn-primary mt-8 min-h-14 text-lg">Request a Free Estimate</Link>
              <a href={phoneHref} className="btn-outline-light mt-3 min-h-14 text-lg">Call {phone}</a>
              <p className="mt-6 text-mist">{hours}</p>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
