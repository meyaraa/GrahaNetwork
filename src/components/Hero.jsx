import { useEffect, useRef } from "react";
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import HeroVisual from "./hero/HeroVisual";

const HEADLINE_WORDS = [
  "Internet",
  "fiber",
  "cepat",
  "untuk",
  "rumah",
  "modern.",
];

export default function Hero() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;

    initGsap();

    const ctx = gsap.context(() => {
      // ─── 1. Immediate page-load reveal ────────────────────────────────────
      const loadTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Badge in
      loadTl.from(
        ".hero-badge",
        { y: -20, opacity: 0, duration: 0.6 },
        0
      );

      // Each headline word tumbles in with perspective
      loadTl.from(
        ".hero-word",
        {
          y: 110,
          opacity: 0,
          rotateX: 25,
          skewY: 4,
          stagger: { each: 0.055, ease: "power2.out" },
          duration: 0.75,
          ease: "reveal",
        },
        0.12
      );

      // Sub copy
      loadTl.from(
        ".hero-sub",
        { y: 28, opacity: 0, duration: 0.6, ease: "power3.out" },
        0.52
      );

      // CTA buttons
      loadTl.from(
        ".hero-cta",
        {
          y: 20,
          opacity: 0,
          scale: 0.96,
          stagger: 0.1,
          duration: 0.5,
          ease: "back.out(1.4)",
        },
        0.65
      );

      // Visual panel
      loadTl.from(
        ".hero-visual-wrap",
        { x: 55, opacity: 0, scale: 0.94, duration: 0.85, ease: "power3.out" },
        0.2
      );

      // Ambient glow pulse in
      loadTl.from(
        ".hero-bg-glow",
        { scale: 0.6, opacity: 0, duration: 1.4, ease: "power2.out" },
        0
      );

      // Red accent lines slide in
      loadTl.from(
        ".hero-accent-line",
        {
          scaleX: 0,
          opacity: 0,
          duration: 1.0,
          stagger: 0.2,
          ease: "power3.out",
          transformOrigin: "left center",
        },
        0.4
      );

      // ─── 2. Scroll-based parallax ─────────────────────────────────────────
      const scrollConfig = {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=130%",
        scrub: 1.2,
      };

      gsap.to(".hero-parallax-slow", { y: -40, scrollTrigger: scrollConfig });
      gsap.to(".hero-parallax-mid", { y: -70, scrollTrigger: scrollConfig });
      gsap.to(".hero-parallax-fast", { y: -110, scrollTrigger: scrollConfig });
      gsap.to(".hero-parallax-grid", {
        y: 40,
        opacity: 0.1,
        scrollTrigger: scrollConfig,
      });
      gsap.to(".hero-bg-glow", {
        scale: 1.25,
        opacity: 0.6,
        scrollTrigger: scrollConfig,
      });

      // Scroll-driven content fade up
      gsap.to(contentRef.current, {
        y: -50,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=130%",
          scrub: 2,
        },
      });

      // ─── 3. Mouse parallax for depth layers ───────────────────────────────
      const section = sectionRef.current;
      const onMouseMove = (e) => {
        const rect = section.getBoundingClientRect();
        // Normalised -1 → +1
        const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

        gsap.to(".hero-mouse-d1", {
          x: mx * 8,
          y: my * 6,
          duration: 1.2,
          ease: "power1.out",
          overwrite: "auto",
        });
        gsap.to(".hero-mouse-d2", {
          x: mx * 16,
          y: my * 12,
          duration: 1.4,
          ease: "power1.out",
          overwrite: "auto",
        });
        gsap.to(".hero-mouse-d3", {
          x: mx * 26,
          y: my * 20,
          duration: 1.6,
          ease: "power1.out",
          overwrite: "auto",
        });
        // Background glow follows slowly
        gsap.to(".hero-bg-glow", {
          x: mx * 40,
          y: my * 30,
          duration: 2.5,
          ease: "power1.out",
          overwrite: "auto",
        });
      };

      const onMouseLeave = () => {
        gsap.to(
          [".hero-mouse-d1", ".hero-mouse-d2", ".hero-mouse-d3", ".hero-bg-glow"],
          {
            x: 0,
            y: 0,
            duration: 1.8,
            ease: "power2.out",
            overwrite: "auto",
          }
        );
      };

      section.addEventListener("mousemove", onMouseMove);
      section.addEventListener("mouseleave", onMouseLeave);

      // ─── 4. Magnetic CTA hover ────────────────────────────────────────────
      const ctaButtons = section.querySelectorAll(".hero-cta-magnetic");
      const cleanupMagnetic = [];

      ctaButtons.forEach((btn) => {
        const onEnter = (e) => {
          const rect = btn.getBoundingClientRect();
          const bx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const by = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          gsap.to(btn, {
            x: bx * 5,
            y: by * 4,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const bx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const by = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          gsap.to(btn, {
            x: bx * 6,
            y: by * 5,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.5)",
            overwrite: "auto",
          });
        };

        btn.addEventListener("mouseenter", onEnter);
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanupMagnetic.push(() => {
          btn.removeEventListener("mouseenter", onEnter);
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });

      return () => {
        section.removeEventListener("mousemove", onMouseMove);
        section.removeEventListener("mouseleave", onMouseLeave);
        cleanupMagnetic.forEach((fn) => fn());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100dvh] overflow-hidden bg-brand-navy-mid"
    >
      {/* Background layers */}
      <div className="hero-bg-glow hero-mouse-d1 pointer-events-none absolute -top-[20%] left-[-10%] h-[700px] w-[700px] rounded-full bg-brand-red/15 blur-[130px]" />
      <div className="hero-mouse-d1 pointer-events-none absolute -top-[10%] right-[-5%] h-[500px] w-[500px] rounded-full bg-brand-red/8 blur-[100px]" />

      {/* Deep grid — slowest layer */}
      <div className="hero-parallax-grid hero-mouse-d1 pointer-events-none absolute inset-0 network-grid opacity-[0.35]" />

      {/* Floating decorative orbs — mid depth */}
      <div className="hero-mouse-d2 pointer-events-none absolute top-[15%] right-[8%] h-2 w-2 rounded-full bg-brand-red/70 shadow-[0_0_12px_rgba(229,57,53,0.8)]" />
      <div className="hero-mouse-d2 pointer-events-none absolute top-[60%] left-[6%] h-1.5 w-1.5 rounded-full bg-brand-red/50 shadow-[0_0_8px_rgba(229,57,53,0.6)]" />
      <div className="hero-mouse-d3 pointer-events-none absolute top-[35%] right-[18%] h-1 w-1 rounded-full bg-white/40" />
      <div className="hero-mouse-d3 pointer-events-none absolute bottom-[30%] left-[15%] h-1.5 w-1.5 rounded-full bg-white/25" />

      {/* Red accent lines */}
      <div className="hero-accent-line pointer-events-none absolute top-[18%] left-0 h-px w-[30%] bg-gradient-to-r from-brand-red/60 to-transparent" />
      <div className="hero-accent-line pointer-events-none absolute bottom-[22%] right-0 h-px w-[25%] bg-gradient-to-l from-brand-red/40 to-transparent" />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-center px-6 pb-16 pt-24 lg:pt-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Copy — left */}
          <div className="order-2 lg:order-1 text-left">
            <p className="hero-badge hero-sub mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-red">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red animate-pulse" />
              Graha Network Fiber
            </p>

            <h1
              className="text-brand-text font-bold leading-[0.95] tracking-tighter"
              style={{ perspective: "800px" }}
            >
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] overflow-hidden">
                {HEADLINE_WORDS.slice(0, 3).map((word) => (
                  <span
                    key={word}
                    className={`hero-word inline-block mr-[0.2em] ${
                      word === "fiber" ? "text-brand-red" : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.25rem] mt-1 overflow-hidden">
                {HEADLINE_WORDS.slice(3).map((word) => (
                  <span
                    key={word}
                    className={`hero-word inline-block mr-[0.2em] ${
                      word === "modern." ? "text-brand-red italic" : ""
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-sub mt-6 max-w-lg text-base md:text-lg text-brand-muted leading-relaxed">
              Koneksi fiber tanpa batas kuota. Stabil untuk streaming,
              meeting, belajar, dan gaming setiap hari.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#coverage"
                className="hero-cta hero-cta-magnetic group inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white transition-[box-shadow] duration-300 hover:shadow-[0_0_40px_rgba(229,57,53,0.55)] active:scale-[0.98]"
              >
                Cek Area
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
              <a
                href="#harga"
                className="hero-cta hero-cta-magnetic inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-brand-text transition-all duration-300 hover:border-brand-red/40 hover:bg-white/[0.08] active:scale-[0.98]"
              >
                Lihat Paket
              </a>
            </div>
          </div>

          {/* Visual — right */}
          <div className="hero-visual-wrap order-1 lg:order-2">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
