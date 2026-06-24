import { useEffect, useRef } from "react";
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Activity, ShieldCheck, MessageCircle, MapPinned, Zap } from "lucide-react";

/* ─── Bento tile definitions ─────────────────────────────────────────────── */
/* Each tile maps to a specific grid area in the asymmetric bento layout.     */

const TILES = [
  {
    id: "monitoring",
    area: "monitoring",
    icon: Activity,
    label: "01",
    title: "Monitoring\nJaringan",
    body: "Tim kami memantau kualitas jaringan secara berkala untuk menjaga koneksi tetap stabil dan minim gangguan.",
    size: "wide",        // spans 2 cols on desktop
    accent: true,        // red tinted
    visual: "activity",
  },
  {
    id: "fiber",
    area: "fiber",
    icon: ShieldCheck,
    label: "02",
    title: "Fiber Optic\nStabil",
    body: "Kecepatan konsisten dengan latency rendah untuk streaming, meeting online, belajar, dan gaming.",
    size: "tall",        // spans 2 rows on desktop
    accent: false,
    visual: "fiber",
  },
  {
    id: "support",
    area: "support",
    icon: MessageCircle,
    label: "03",
    title: "Support\nCepat",
    body: "Butuh bantuan? Admin siap membantu melalui WhatsApp dengan respon yang cepat dan jelas.",
    size: "normal",
    accent: false,
    visual: "support",
  },
  {
    id: "coverage",
    area: "coverage",
    icon: MapPinned,
    label: "04",
    title: "Cek Area\nMudah",
    body: "Cukup kirim lokasi Anda dan tim kami akan membantu mengecek ketersediaan jaringan dengan cepat.",
    size: "normal",
    accent: false,
    visual: "map",
  },
];

/* ─── Micro-visual components embedded in each tile ─────────────────────── */

function ActivityVisual() {
  return (
    <div className="absolute bottom-0 right-0 w-full h-32 px-6 pb-4 pointer-events-none" aria-hidden="true">
      <svg viewBox="0 0 280 80" fill="none" className="w-full h-full opacity-30">
        <defs>
          <linearGradient id="actGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E53935" stopOpacity="0" />
            <stop offset="50%" stopColor="#E53935" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E53935" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="actFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E53935" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#E53935" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Area fill */}
        <path
          d="M0,60 L20,55 L45,40 L70,50 L95,30 L120,45 L145,20 L170,35 L195,15 L220,28 L245,10 L270,22 L280,18 L280,80 L0,80 Z"
          fill="url(#actFill)"
        />
        {/* Line */}
        <path
          d="M0,60 L20,55 L45,40 L70,50 L95,30 L120,45 L145,20 L170,35 L195,15 L220,28 L245,10 L270,22 L280,18"
          stroke="url(#actGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Animated dot at the tip */}
        <circle cx="280" cy="18" r="3.5" fill="#E53935" opacity="0.9" />
      </svg>
    </div>
  );
}

function FiberVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
      {/* Concentric pulsing rings */}
      {[60, 90, 120, 150].map((size, i) => (
        <div
          key={i}
          className="ft-fiber-ring absolute rounded-full border border-brand-red/20"
          style={{ width: size, height: size }}
        />
      ))}
      {/* Core */}
      <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-brand-red/40 bg-brand-navy-mid/80">
        <Zap size={22} className="text-brand-red" />
      </div>
    </div>
  );
}

function SupportVisual() {
  const msgs = [
    { text: "Koneksi saya lambat", mine: false, delay: "0s" },
    { text: "Segera kami cek!", mine: true, delay: "0.15s" },
    { text: "Sudah normal? 🙏", mine: false, delay: "0.3s" },
  ];
  return (
    <div className="absolute bottom-6 left-5 right-5 space-y-2 pointer-events-none" aria-hidden="true">
      {msgs.map((m, i) => (
        <div
          key={i}
          className={`ft-msg flex ${m.mine ? "justify-end" : "justify-start"}`}
          style={{ opacity: 0, transform: "translateY(8px)" }}
        >
          <span
            className={`inline-block max-w-[80%] rounded-2xl px-3 py-1.5 text-[10px] leading-snug ${
              m.mine
                ? "bg-brand-red/90 text-white rounded-br-sm"
                : "bg-white/[0.07] text-brand-muted border border-white/10 rounded-bl-sm"
            }`}
          >
            {m.text}
          </span>
        </div>
      ))}
    </div>
  );
}

function MapVisual() {
  return (
    <div className="absolute bottom-4 right-4 pointer-events-none" aria-hidden="true">
      <div className="relative">
        {/* Outer ping */}
        <div className="ft-map-ping absolute inset-0 rounded-full border border-brand-red/50" style={{ width: 52, height: 52, top: -8, left: -8 }} />
        <div className="ft-map-ping2 absolute inset-0 rounded-full border border-brand-red/25" style={{ width: 72, height: 72, top: -18, left: -18 }} />
        {/* Pin body */}
        <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand-red shadow-[0_0_20px_rgba(229,57,53,0.5)]">
          <MapPinned size={16} className="text-white" />
        </div>
      </div>
    </div>
  );
}

/* ─── Individual Bento Card ──────────────────────────────────────────────── */

function BentoCard({ tile, className = "" }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !cardRef.current) return;
    const card = cardRef.current;

    const onEnter = () => {
      gsap.to(card, {
        y: -6,
        scale: 1.015,
        duration: 0.45,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".ft-icon-wrap"), {
        scale: 1.12,
        rotate: -4,
        duration: 0.4,
        ease: "back.out(2)",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".ft-number"), {
        opacity: 0.8,
        duration: 0.3,
        overwrite: "auto",
      });
      // Reveal the bottom border glow
      gsap.to(card.querySelector(".ft-border-glow"), {
        opacity: 1,
        duration: 0.4,
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: "elastic.out(1, 0.6)",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".ft-icon-wrap"), {
        scale: 1,
        rotate: 0,
        duration: 0.4,
        ease: "back.out(1.4)",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".ft-number"), {
        opacity: 0.06,
        duration: 0.3,
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".ft-border-glow"), {
        opacity: 0,
        duration: 0.4,
        overwrite: "auto",
      });
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion]);

  const Icon = tile.icon;

  return (
    <div
      ref={cardRef}
      className={`ft-card group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-brand-navy-light/60 backdrop-blur-sm ${className}`}
      style={{ willChange: "transform" }}
    >
      {/* Bottom glow strip — appears on hover */}
      <div
        className="ft-border-glow pointer-events-none absolute bottom-0 left-[10%] right-[10%] h-px opacity-0"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(229,57,53,0.7) 50%, transparent)",
          boxShadow: "0 0 20px 4px rgba(229,57,53,0.25)",
        }}
      />

      {/* Red corner accent — visible on accent tiles */}
      {tile.accent && (
        <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 opacity-15"
          style={{ background: "radial-gradient(circle at top right, #E53935, transparent 70%)" }} />
      )}

      {/* Grid micro-texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Card content */}
      <div className="relative z-10 flex h-full flex-col p-7 lg:p-8">
        {/* Top row: number + icon */}
        <div className="flex items-start justify-between">
          <span
            className="ft-number font-mono text-5xl font-bold leading-none text-white select-none"
            style={{ opacity: 0.06, transition: "opacity 0.3s" }}
          >
            {tile.label}
          </span>
          <div
            className="ft-icon-wrap flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
            style={{
              background: tile.accent
                ? "rgba(229,57,53,0.2)"
                : "rgba(229,57,53,0.08)",
              border: "1px solid rgba(229,57,53,0.2)",
            }}
          >
            <Icon size={22} className="text-brand-red" />
          </div>
        </div>

        {/* Title */}
        <h3
          className="mt-auto pt-6 text-2xl lg:text-3xl font-bold leading-tight tracking-tight text-brand-text whitespace-pre-line"
        >
          {tile.title}
        </h3>

        {/* Body */}
        <p className="mt-3 text-sm leading-relaxed text-brand-muted max-w-sm">
          {tile.body}
        </p>
      </div>

      {/* Micro-visual overlay */}
      {tile.visual === "activity" && <ActivityVisual />}
      {tile.visual === "fiber"    && <FiberVisual />}
      {tile.visual === "support"  && <SupportVisual />}
      {tile.visual === "map"      && <MapVisual />}
    </div>
  );
}

/* ─── Main Section ───────────────────────────────────────────────────────── */

export default function Features() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    initGsap();

    const ctx = gsap.context(() => {
      // ── Header reveal ──────────────────────────────────────────
      gsap.from(".ft-label", {
        opacity: 0,
        y: -14,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ft-header",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".ft-headline", {
        opacity: 0,
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        delay: 0.1,
        scrollTrigger: {
          trigger: ".ft-header",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".ft-sub", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.22,
        scrollTrigger: {
          trigger: ".ft-header",
          start: "top 86%",
          once: true,
        },
      });

      // ── Bento cards staggered reveal ──────────────────────────
      // Large card first, then the others in a wave
      gsap.from(".ft-card-wide", {
        opacity: 0,
        y: 50,
        scale: 0.97,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ft-bento",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".ft-card-tall", {
        opacity: 0,
        x: 40,
        scale: 0.96,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.15,
        scrollTrigger: {
          trigger: ".ft-bento",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".ft-card-sm", {
        opacity: 0,
        y: 40,
        scale: 0.97,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.28,
        scrollTrigger: {
          trigger: ".ft-bento",
          start: "top 80%",
          once: true,
        },
      });

      // ── Fiber rings pulse ──────────────────────────────────────
      gsap.to(".ft-fiber-ring", {
        scale: 1.6,
        opacity: 0,
        duration: 2.4,
        stagger: { each: 0.6, repeat: -1 },
        ease: "power1.out",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      // ── Map ping ───────────────────────────────────────────────
      gsap.to(".ft-map-ping", {
        scale: 1.5,
        opacity: 0,
        duration: 1.8,
        repeat: -1,
        ease: "power1.out",
        transformOrigin: "50% 50%",
      });
      gsap.to(".ft-map-ping2", {
        scale: 1.4,
        opacity: 0,
        duration: 2.2,
        repeat: -1,
        ease: "power1.out",
        delay: 0.5,
        transformOrigin: "50% 50%",
      });

      // ── Support message bubble entrance (delayed, staggered) ───
      gsap.to(".ft-msg", {
        opacity: 1,
        y: 0,
        stagger: 0.3,
        duration: 0.5,
        ease: "power3.out",
        delay: 0.6,
        scrollTrigger: {
          trigger: ".ft-bento",
          start: "top 75%",
          once: true,
        },
      });

      // ── Floating ambient orbs ──────────────────────────────────
      gsap.to(".ft-orb-a", {
        y: -18,
        x: 10,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".ft-orb-b", {
        y: 14,
        x: -12,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="layanan"
      className="relative overflow-hidden bg-brand-navy py-28 md:py-36"
    >
      {/* ── Ambient background glows ─────────────────────────── */}
      <div
        className="ft-orb-a pointer-events-none absolute -left-[10%] top-[10%] h-[500px] w-[500px] rounded-full blur-[160px]"
        style={{ background: "rgba(229,57,53,0.07)" }}
      />
      <div
        className="ft-orb-b pointer-events-none absolute -right-[8%] bottom-[5%] h-[600px] w-[600px] rounded-full blur-[180px]"
        style={{ background: "rgba(229,57,53,0.06)" }}
      />

      {/* ── Fine dot grid ────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* ── Section header ───────────────────────────────── */}
        <div className="ft-header mb-16 md:mb-20 max-w-3xl">
          <div className="ft-label mb-5 inline-flex items-center gap-2.5 rounded-full border border-brand-red/20 bg-brand-red/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
            <span className="h-1 w-4 rounded-full bg-brand-red/60" />
            Mengapa Memilih Kami
          </div>

          <h2 className="ft-headline text-4xl font-bold leading-[1.08] tracking-tight text-brand-text md:text-5xl lg:text-6xl">
            Internet yang lebih{" "}
            <span className="text-brand-red italic">stabil</span>,<br />
            lebih cepat, dan lebih nyaman.
          </h2>

          <p className="ft-sub mt-5 max-w-xl text-base leading-relaxed text-brand-muted md:text-lg">
            Kami fokus pada kualitas jaringan, dukungan cepat, dan pengalaman
            internet yang konsisten setiap hari untuk rumah maupun usaha.
          </p>
        </div>

        <div
          className="ft-bento grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2"
          style={{ minHeight: 540 }}
        >
          {/* Tile 1 — Monitoring (wide: col-span-2) */}
          <BentoCard
            tile={TILES[0]}
            className="ft-card-wide lg:col-span-2 min-h-[260px] lg:min-h-0"
          />

          {/* Tile 2 — Fiber (tall: row-span-2) */}
          <BentoCard
            tile={TILES[1]}
            className="ft-card-tall lg:row-span-2 min-h-[300px]"
          />

          {/* Tile 3 — Support */}
          <BentoCard
            tile={TILES[2]}
            className="ft-card-sm min-h-[240px] lg:min-h-0"
          />

          {/* Tile 4 — Coverage */}
          <BentoCard
            tile={TILES[3]}
            className="ft-card-sm min-h-[240px] lg:min-h-0"
          />
        </div>


      </div>
    </section>
  );
}
