import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { NAV_LINKS, buildWaUrl } from "../constants/theme";

export default function Navbar() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const waUrl = buildWaUrl(
    "Halo Graha Network, saya ingin daftar internet fiber."
  );

  useEffect(() => {
    if (reduceMotion || !navRef.current) return undefined;

    initGsap();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 60,
        end: 99999,
        onEnter: () => {
          gsap.to(".nav-shell", {
            backgroundColor: "rgba(8, 19, 38, 0.92)",
            borderColor: "rgba(255, 255, 255, 0.14)",
            boxShadow: "0 12px 48px rgba(0, 0, 0, 0.45)",
            duration: 0.4,
            overwrite: true,
          });
        },
        onLeaveBack: () => {
          gsap.to(".nav-shell", {
            backgroundColor: "rgba(8, 19, 38, 0.4)",
            borderColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
            duration: 0.4,
            overwrite: true,
          });
        },
      });

      gsap.from(".nav-item", {
        y: -16,
        opacity: 0,
        stagger: 0.06,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.15,
      });
    }, navRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  useEffect(() => {
    if (!menuRef.current) return;

    if (open && !reduceMotion) {
      gsap.fromTo(
        ".mobile-nav-link",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: "power3.out" }
      );
    }

    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, reduceMotion]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header ref={navRef} className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:pt-5">
        <nav
          className="nav-shell mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/[0.08] bg-brand-navy-mid/40 px-4 py-3 backdrop-blur-md md:px-6 md:py-3.5"
          aria-label="Navigasi utama"
        >
          {/* Logo */}
          <a href="#" className="nav-item flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-red/15 text-sm font-bold text-brand-red">
              G
            </span>
            <span className="text-base font-bold tracking-tight text-brand-text md:text-lg">
              Graha
              <span className="text-brand-red">Net</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="nav-item hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-muted transition-colors duration-200 hover:text-brand-text"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA + mobile toggle */}
          <div className="nav-item flex items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:shadow-[0_0_24px_rgba(229,57,53,0.4)] active:scale-[0.98] sm:inline-flex"
            >
              Daftar via WhatsApp
            </a>

            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              <span
                className={`absolute h-0.5 w-5 bg-brand-text transition-all duration-300 ${
                  open ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 bg-brand-text transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute h-0.5 w-5 bg-brand-text transition-all duration-300 ${
                  open ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        ref={menuRef}
        className={`fixed inset-0 z-[60] flex flex-col bg-brand-navy/95 backdrop-blur-xl transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="flex flex-1 flex-col justify-center px-8 pt-24">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="mobile-nav-link border-b border-white/[0.06] py-5 text-3xl font-bold tracking-tight text-brand-text transition-colors hover:text-brand-red"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className="mobile-nav-link mt-10 inline-flex items-center justify-center rounded-full bg-brand-red py-4 text-base font-semibold text-white"
          >
            Daftar via WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
