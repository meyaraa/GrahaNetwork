import { useEffect, useRef } from "react";
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Check, Zap, Wifi, Monitor, Gamepad2, Building2 } from "lucide-react";

/* ─── Package data (all prices and content unchanged) ───────────────── */
const PACKAGES = [
  {
    id: "basic",
    speed: "10",
    price: "150.000",
    name: "Paket 10 Mbps",
    recommended: "Browsing, Sosial Media & Streaming",
    tag: "Starter",
    UseIcon: Wifi,
    popular: false,
    features: [
      "Unlimited Kuota",
      "Streaming HD",
      "Hingga 3 Device",
    ],
  },
  {
    id: "home",
    speed: "20",
    price: "200.000",
    name: "Paket 20 Mbps",
    recommended: "Keluarga & Work From Home",
    tag: "Populer",
    UseIcon: Monitor,
    popular: true,          // ← highlighted card
    features: [
      "Unlimited Kuota",
      "Streaming Full HD",
      "Hingga 5 Device",
      "Prioritas Support",
    ],
  },
  {
    id: "gaming",
    speed: "30",
    price: "250.000",
    name: "Paket 30 Mbps",
    recommended: "Gaming & Streaming Bersamaan",
    tag: "Gaming",
    UseIcon: Gamepad2,
    popular: false,
    features: [
      "Unlimited Kuota",
      "Gaming & Streaming",
      "Hingga 8 Device",
    ],
  },
  {
    id: "pro",
    speed: "50",
    price: "300.000",
    name: "Paket 50 Mbps",
    recommended: "Rumah Besar & UMKM",
    tag: "Pro",
    UseIcon: Building2,
    popular: false,
    features: [
      "Unlimited Kuota",
      "Gaming Intensif",
      "Hingga 15 Device",
    ],
  },
];

/* ─── Speed bar visual (animated on hover / reveal) ─────────────────── */
function SpeedBar({ speed, popular }) {
  const pct = (parseInt(speed) / 50) * 100;
  return (
    <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
      <div
        className="pr-speed-bar absolute left-0 top-0 h-full rounded-full"
        style={{
          width: `${pct}%`,
          background: popular
            ? "linear-gradient(90deg, #b91c1c, #E53935, #ff6b6b)"
            : "linear-gradient(90deg, rgba(229,57,53,0.5), rgba(229,57,53,0.9))",
        }}
      />
    </div>
  );
}

/* ─── Individual pricing card ────────────────────────────────────────── */
function PricingCard({ pkg, index }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const Icon = pkg.UseIcon;

  useEffect(() => {
    if (reduceMotion || !cardRef.current) return;
    const card = cardRef.current;

    // Animate speed bar on scroll reveal (triggered from parent timeline)
    // Speed bar width animates from 0 to final width
    const bar = card.querySelector(".pr-speed-bar");
    const pct = (parseInt(pkg.speed) / 50) * 100;
    gsap.fromTo(
      bar,
      { width: "0%" },
      {
        width: `${pct}%`,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.35 + index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          once: true,
        },
      }
    );

    // Hover handlers
    const onEnter = () => {
      gsap.to(card, {
        y: pkg.popular ? -10 : -8,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
      if (!pkg.popular) {
        gsap.to(card.querySelector(".pr-border-glow"), {
          opacity: 1,
          duration: 0.4,
          overwrite: "auto",
        });
      }
      gsap.to(card.querySelector(".pr-icon"), {
        scale: 1.15,
        rotate: -6,
        duration: 0.4,
        ease: "back.out(2)",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".pr-cta"), {
        scale: 1.03,
        duration: 0.3,
        ease: "back.out(1.5)",
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      gsap.to(card, {
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.65)",
        overwrite: "auto",
      });
      if (!pkg.popular) {
        gsap.to(card.querySelector(".pr-border-glow"), {
          opacity: 0,
          duration: 0.4,
          overwrite: "auto",
        });
      }
      gsap.to(card.querySelector(".pr-icon"), {
        scale: 1,
        rotate: 0,
        duration: 0.4,
        ease: "back.out(1.4)",
        overwrite: "auto",
      });
      gsap.to(card.querySelector(".pr-cta"), {
        scale: 1,
        duration: 0.4,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    };

    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mouseleave", onLeave);
    return () => {
      card.removeEventListener("mouseenter", onEnter);
      card.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion, pkg, index]);

  if (pkg.popular) {
    // ── RECOMMENDED (highlighted) card ─────────────────────────────
    return (
      <div
        ref={cardRef}
        className="pr-card relative flex flex-col rounded-3xl"
        style={{ willChange: "transform" }}
      >
        {/* Outer glow ring */}
        <div className="pointer-events-none absolute -inset-[1px] rounded-3xl"
          style={{ background: "linear-gradient(135deg, rgba(229,57,53,0.6) 0%, rgba(229,57,53,0.15) 50%, rgba(229,57,53,0.4) 100%)" }}
        />

        {/* Card body */}
        <div className="relative flex h-full flex-col rounded-3xl bg-brand-navy-mid p-8 overflow-hidden">
          {/* Inner ambient glow */}
          <div className="pointer-events-none absolute -top-[30%] -right-[20%] h-[300px] w-[300px] rounded-full blur-[80px]"
            style={{ background: "rgba(229,57,53,0.18)" }} />
          <div className="pointer-events-none absolute -bottom-[20%] -left-[10%] h-[200px] w-[200px] rounded-full blur-[60px]"
            style={{ background: "rgba(229,57,53,0.1)" }} />

          {/* Grid texture */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }} />

          {/* Tag */}
          <div className="mb-6 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-red/20 border border-brand-red/30 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-red">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
              {pkg.tag}
            </span>
            <div className="pr-icon flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-red/20 border border-brand-red/30"
              style={{ willChange: "transform" }}>
              <Icon size={18} className="text-brand-red" />
            </div>
          </div>

          {/* Speed display */}
          <div className="mb-2 flex items-end gap-2">
            <span className="font-mono text-8xl font-bold leading-none tracking-tighter text-brand-text">
              {pkg.speed}
            </span>
            <span className="mb-3 text-lg font-semibold text-brand-muted">Mbps</span>
          </div>

          {/* Speed bar */}
          <SpeedBar speed={pkg.speed} popular={true} />

          {/* Use case */}
          <p className="mt-4 text-sm font-medium text-brand-muted">
            {pkg.recommended}
          </p>

          {/* Price */}
          <div className="mt-6 mb-8">
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-medium text-brand-muted">Rp</span>
              <span className="font-mono text-4xl font-bold tracking-tight text-brand-text">
                {pkg.price}
              </span>
            </div>
            <span className="text-xs text-brand-muted">/bulan</span>
          </div>

          {/* Divider */}
          <div className="mb-6 h-px w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(229,57,53,0.3), transparent)" }} />

          {/* Features */}
          <ul className="mb-8 space-y-3">
            {pkg.features.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-brand-text/90">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-red/20 border border-brand-red/30">
                  <Check size={11} className="text-brand-red" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            className="pr-cta mt-auto w-full rounded-2xl bg-brand-red py-4 text-sm font-bold text-white transition-[box-shadow] duration-300 hover:shadow-[0_0_40px_rgba(229,57,53,0.5)] active:scale-[0.98]"
            style={{ willChange: "transform" }}
          >
            Pilih Paket
          </button>
        </div>
      </div>
    );
  }

  // ── Standard card ─────────────────────────────────────────────────────
  return (
    <div
      ref={cardRef}
      className="pr-card relative flex flex-col rounded-3xl border border-white/[0.07] bg-brand-navy-light/50 p-8 backdrop-blur-sm overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {/* Bottom edge glow — appears on hover */}
      <div
        className="pr-border-glow pointer-events-none absolute bottom-0 left-[15%] right-[15%] h-px opacity-0"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(229,57,53,0.65) 50%, transparent)",
          boxShadow: "0 0 18px 4px rgba(229,57,53,0.2)",
        }}
      />

      {/* Subtle inner red corner */}
      <div className="pointer-events-none absolute top-0 right-0 h-24 w-24 opacity-10"
        style={{ background: "radial-gradient(circle at top right, #E53935, transparent 70%)" }} />

      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.15) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }} />

      {/* Tag */}
      <div className="mb-6 flex items-center justify-between">
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-muted">
          {pkg.tag}
        </span>
        <div className="pr-icon flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"
          style={{ willChange: "transform" }}>
          <Icon size={18} className="text-brand-muted" />
        </div>
      </div>

      {/* Speed display */}
      <div className="mb-2 flex items-end gap-2">
        <span className="font-mono text-8xl font-bold leading-none tracking-tighter text-brand-text">
          {pkg.speed}
        </span>
        <span className="mb-3 text-lg font-semibold text-brand-muted">Mbps</span>
      </div>

      {/* Speed bar */}
      <SpeedBar speed={pkg.speed} popular={false} />

      {/* Use case */}
      <p className="mt-4 text-sm font-medium text-brand-muted">
        {pkg.recommended}
      </p>

      {/* Price */}
      <div className="mt-6 mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-xs font-medium text-brand-muted">Rp</span>
          <span className="font-mono text-4xl font-bold tracking-tight text-brand-text">
            {pkg.price}
          </span>
        </div>
        <span className="text-xs text-brand-muted">/bulan</span>
      </div>

      {/* Divider */}
      <div className="mb-6 h-px w-full bg-white/[0.06]" />

      {/* Features */}
      <ul className="mb-8 space-y-3">
        {pkg.features.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm text-brand-muted">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-brand-red/25 bg-brand-red/8">
              <Check size={11} className="text-brand-red" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className="pr-cta mt-auto w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 text-sm font-semibold text-brand-text transition-all duration-300 hover:border-brand-red/40 hover:bg-brand-red/[0.06] active:scale-[0.98]"
        style={{ willChange: "transform" }}
      >
        Pilih Paket
      </button>
    </div>
  );
}

/* ─── Main Section ──────────────────────────────────────────────────── */
export default function Pricing() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    initGsap();

    const ctx = gsap.context(() => {
      // ── Section label + headline ──────────────────────────────
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".pr-header",
          start: "top 85%",
          once: true,
        },
      });

      headerTl
        .from(".pr-label", { opacity: 0, y: -16, duration: 0.6, ease: "power3.out" }, 0)
        .from(".pr-headline", { opacity: 0, y: 32, duration: 0.75, ease: "power3.out" }, 0.1)
        .from(".pr-sub", { opacity: 0, y: 20, duration: 0.65, ease: "power3.out" }, 0.22);

      // ── Cards staggered progressive reveal ────────────────────
      // Non-popular cards come from below; popular card has special entry
      gsap.from(".pr-card:not(.pr-card-popular)", {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 0.85,
        stagger: { each: 0.14, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pr-grid",
          start: "top 80%",
          once: true,
        },
      });

      // Popular card: drops from above with slight rotation, then snaps
      gsap.from(".pr-card-popular", {
        opacity: 0,
        y: -40,
        scale: 0.93,
        rotateX: 8,
        duration: 1.0,
        ease: "back.out(1.3)",
        delay: 0.2,
        scrollTrigger: {
          trigger: ".pr-grid",
          start: "top 80%",
          once: true,
        },
      });

      // ── Floating ambient orbs ─────────────────────────────────
      gsap.to(".pr-orb-a", {
        y: -22, x: 14,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".pr-orb-b", {
        y: 18, x: -10,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });

      // ── Footnote fade ─────────────────────────────────────────
      gsap.from(".pr-footnote", {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pr-footnote",
          start: "top 92%",
          once: true,
        },
      });

      // ── Stats strip reveal ────────────────────────────────────
      gsap.from(".pr-stat", {
        opacity: 0,
        y: 24,
        scale: 0.96,
        stagger: 0.1,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pr-stats",
          start: "top 88%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  // Mark the popular card's wrapper for GSAP targeting
  const popularIndex = PACKAGES.findIndex((p) => p.popular);

  return (
    <section
      ref={sectionRef}
      id="harga"
      className="relative overflow-hidden bg-brand-navy-mid py-28 md:py-36"
    >
      {/* ── Ambient depth glows ───────────────────────────────── */}
      <div
        className="pr-orb-a pointer-events-none absolute top-[5%] left-[-8%] h-[600px] w-[600px] rounded-full blur-[160px]"
        style={{ background: "rgba(229,57,53,0.07)" }}
      />
      <div
        className="pr-orb-b pointer-events-none absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full blur-[180px]"
        style={{ background: "rgba(229,57,53,0.06)" }}
      />

      {/* ── Fine dot grid ────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Diagonal accent line ─────────────────────────────── */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-full w-px opacity-[0.04]"
        style={{ background: "linear-gradient(180deg, transparent, rgba(229,57,53,0.8) 50%, transparent)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* ── Section header — left-aligned ────────────────── */}
        <div className="pr-header mb-14 md:mb-20 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="pr-label mb-5 inline-flex items-center gap-2.5 rounded-full border border-brand-red/20 bg-brand-red/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              <Zap size={10} className="text-brand-red" />
              Paket Internet
            </div>
            <h2 className="pr-headline text-4xl font-bold leading-[1.07] tracking-tight text-brand-text md:text-5xl lg:text-6xl">
              Pilih paket yang{" "}
              <span className="text-brand-red italic">sesuai</span>
              <br className="hidden sm:block" /> kebutuhanmu.
            </h2>
          </div>
          <p className="pr-sub max-w-sm text-sm leading-relaxed text-brand-muted md:text-base lg:text-right">
            Semua paket menggunakan jaringan Fiber Optic, kuota unlimited,
            dan koneksi stabil sepanjang hari.
          </p>
        </div>

        {/* ── Pricing grid ─────────────────────────────────── */}
        <div
          className="pr-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch"
        >
          {PACKAGES.map((pkg, index) => (
            <div
              key={pkg.id}
              className={index === popularIndex ? "pr-card-popular" : ""}
              style={{ display: "contents" }}
            >
              <PricingCard pkg={pkg} index={index} />
            </div>
          ))}
        </div>

        {/* ── Highlight strip under recommended ───────────── */}
        <div className="mt-5 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-brand-red/15 bg-brand-red/[0.06] px-5 py-2.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
            <span className="text-xs font-medium text-brand-muted">
              Paket <span className="text-brand-text font-semibold">20 Mbps</span> paling banyak dipilih pelanggan GrahaNet
            </span>
          </div>
        </div>

        {/* ── Footnote ─────────────────────────────────────── */}
        <p className="pr-footnote mt-8 text-center text-xs text-brand-muted/60">
          *Harga belum termasuk PPN 11%
        </p>

      </div>
    </section>
  );
}