import { useEffect, useRef } from "react";
import { gsap, initGsap } from "../../motion/gsap.config";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// Data-packet traveller along a path
function DataPacket({ pathId, delay = 0, color = "#E53935" }) {
  return (
    <circle r="3.5" fill={color} filter="url(#packetGlow)" opacity="0">
      <animateMotion
        dur={`${2.8 + delay * 0.6}s`}
        repeatCount="indefinite"
        begin={`${delay}s`}
        calcMode="linear"
      >
        <mpath href={`#${pathId}`} />
      </animateMotion>
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        keyTimes="0;0.08;0.88;1"
        dur={`${2.8 + delay * 0.6}s`}
        repeatCount="indefinite"
        begin={`${delay}s`}
      />
    </circle>
  );
}

export default function HeroVisual() {
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !rootRef.current) return undefined;

    initGsap();
    const ctx = gsap.context(() => {

      // ─── Entry sequence (staggered) ────────────────────────────────────────
      const entryTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Rings expand from centre
      entryTl.from(
        ".hero-ring",
        {
          scale: 0,
          opacity: 0,
          duration: 1.0,
          stagger: { each: 0.18, from: "start" },
          ease: "back.out(1.2)",
          transformOrigin: "50% 50%",
        },
        0
      );

      // SVG paths draw in
      entryTl.from(
        ".hero-flow-path",
        {
          strokeDasharray: "0 400",
          opacity: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "power2.inOut",
        },
        0.15
      );

      // Hub node pops
      entryTl.from(
        ".hero-hub",
        { scale: 0, opacity: 0, duration: 0.6, ease: "back.out(2)" },
        0.5
      );

      // Endpoint nodes cascade
      entryTl.from(
        ".hero-endpoint",
        {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(2)",
        },
        0.65
      );

      // Floating stat cards slide in
      entryTl.from(
        ".hero-float-a",
        { x: -30, opacity: 0, duration: 0.65, ease: "power3.out" },
        0.55
      );
      entryTl.from(
        ".hero-float-b",
        { x: 30, opacity: 0, duration: 0.65, ease: "power3.out" },
        0.65
      );
      entryTl.from(
        ".hero-float-c",
        { y: 30, opacity: 0, duration: 0.65, ease: "power3.out" },
        0.72
      );
      entryTl.from(
        ".hero-speed-badge",
        { scale: 0, opacity: 0, duration: 0.7, ease: "back.out(1.8)" },
        0.8
      );

      // Orbit dot
      entryTl.from(
        ".hero-orbit-dot",
        { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(2)" },
        0.9
      );

      // ─── Continuous looping animations ────────────────────────────────────

      // Pulsing signal rings (expand + fade)
      gsap.to(".hero-ring", {
        scale: 1.12,
        opacity: 0,
        duration: 3.2,
        stagger: { each: 0.75, repeat: -1 },
        ease: "power1.out",
        repeat: -1,
      });

      // Orbit dot rotation (revolution around hub)
      gsap.to(".hero-orbit-dot", {
        rotation: 360,
        duration: 16,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Counter-orbit dot (opposite direction, smaller)
      gsap.to(".hero-orbit-dot-b", {
        rotation: -360,
        duration: 22,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Floating cards — independent y-axis drift with unique timing
      gsap.to(".hero-float-a", {
        y: -20,
        rotation: -1.2,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-float-b", {
        y: -24,
        rotation: 0.8,
        duration: 5.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.9,
      });
      gsap.to(".hero-float-c", {
        y: -14,
        rotation: -0.5,
        duration: 3.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.6,
      });

      // Speed badge subtle bob
      gsap.to(".hero-speed-badge", {
        y: -12,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.4,
      });

      // Hub node pulse glow
      gsap.to(".hero-hub-glow", {
        scale: 1.6,
        opacity: 0,
        duration: 2.0,
        repeat: -1,
        ease: "power1.out",
      });

      // Endpoint node ping
      gsap.to(".hero-ep-ping", {
        scale: 2.5,
        opacity: 0,
        duration: 1.8,
        stagger: { each: 0.45, repeat: -1 },
        ease: "power1.out",
        repeat: -1,
      });

      // Network connection lines — shimmer effect
      gsap.to(".hero-flow-path", {
        strokeDashoffset: -160,
        duration: 2.8,
        repeat: -1,
        ease: "none",
        stagger: { each: 0.5 },
      });

      // Ambient circle rotate
      gsap.to(".hero-ambient-rotate", {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <div
      ref={rootRef}
      className="hero-visual-wrap hero-visual relative w-full aspect-square max-w-[520px] mx-auto lg:mx-0 lg:ml-auto"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      {/* Depth — ambient glow */}
      <div className="absolute inset-[-12%] ambient-red rounded-full blur-3xl opacity-70" />

      {/* Slowly rotating ambient ring — outermost */}
      <div className="hero-ambient-rotate pointer-events-none absolute inset-[-5%] rounded-full border border-brand-red/[0.06]"
        style={{ borderStyle: "dashed" }} />

      {/* Parallax grid slice */}
      <div className="hero-parallax-grid hero-mouse-d2 absolute inset-0 network-grid opacity-35 rounded-full" />

      {/* Signal rings — centred */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="hero-ring absolute rounded-full border border-brand-red/25"
            style={{
              width: `${28 + i * 19}%`,
              height: `${28 + i * 19}%`,
            }}
          />
        ))}
      </div>

      {/* SVG — data-flow network */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E53935" stopOpacity="0" />
            <stop offset="50%" stopColor="#E53935" stopOpacity="1" />
            <stop offset="100%" stopColor="#E53935" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flowGradB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E53935" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff6b6b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E53935" stopOpacity="0" />
          </linearGradient>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="packetGlow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Primary data paths */}
        <path
          id="path-nw"
          className="hero-flow-path"
          d="M200 200 C150 170, 110 130, 75 80"
          stroke="#E53935"
          strokeWidth="1.5"
          strokeDasharray="10 14"
          strokeLinecap="round"
          strokeOpacity="0.6"
          filter="url(#glow)"
        />
        <path
          id="path-ne"
          className="hero-flow-path"
          d="M200 200 C260 155, 310 110, 340 68"
          stroke="#E53935"
          strokeWidth="1.5"
          strokeDasharray="10 14"
          strokeLinecap="round"
          strokeOpacity="0.6"
          filter="url(#glow)"
        />
        <path
          id="path-se"
          className="hero-flow-path"
          d="M200 200 C255 255, 295 305, 318 348"
          stroke="#E53935"
          strokeWidth="1.5"
          strokeDasharray="10 14"
          strokeLinecap="round"
          strokeOpacity="0.6"
          filter="url(#glow)"
        />
        <path
          id="path-sw"
          className="hero-flow-path"
          d="M200 200 C148 248, 102 298, 80 342"
          stroke="#E53935"
          strokeWidth="1.5"
          strokeDasharray="10 14"
          strokeLinecap="round"
          strokeOpacity="0.6"
          filter="url(#glow)"
        />
        {/* Secondary thinner cross-paths */}
        <path
          id="path-e"
          className="hero-flow-path"
          d="M200 200 C255 200, 310 198, 355 196"
          stroke="#E53935"
          strokeWidth="1"
          strokeDasharray="6 16"
          strokeLinecap="round"
          strokeOpacity="0.35"
          filter="url(#glow)"
        />
        <path
          id="path-s"
          className="hero-flow-path"
          d="M200 200 C200 258, 200 310, 200 358"
          stroke="#E53935"
          strokeWidth="1"
          strokeDasharray="6 16"
          strokeLinecap="round"
          strokeOpacity="0.35"
          filter="url(#glow)"
        />

        {/* Animated data packets — SVG SMIL */}
        <DataPacket pathId="path-nw" delay={0} />
        <DataPacket pathId="path-ne" delay={0.7} />
        <DataPacket pathId="path-se" delay={1.4} />
        <DataPacket pathId="path-sw" delay={2.1} />
        <DataPacket pathId="path-e" delay={0.3} color="#ff8080" />
        <DataPacket pathId="path-s" delay={1.8} color="#ff8080" />

        {/* Endpoint ping rings */}
        {[
          [75, 80],
          [340, 68],
          [318, 348],
          [80, 342],
          [355, 196],
          [200, 358],
        ].map(([cx, cy], i) => (
          <g key={i} className="hero-endpoint">
            {/* Ping ring */}
            <circle
              className="hero-ep-ping"
              cx={cx}
              cy={cy}
              r="8"
              fill="none"
              stroke="#E53935"
              strokeWidth="1"
              strokeOpacity="0.6"
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
            {/* Node body */}
            <circle cx={cx} cy={cy} r="9" fill="#10203A" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="3.5" fill="#E53935" filter="url(#glow)" />
          </g>
        ))}

        {/* Hub — centre focal node */}
        <g className="hero-hub">
          <circle
            className="hero-hub-glow"
            cx="200" cy="200" r="22"
            fill="none"
            stroke="#E53935"
            strokeWidth="2"
            strokeOpacity="0.7"
            style={{ transformOrigin: "200px 200px" }}
          />
          <circle cx="200" cy="200" r="26" fill="#0D1B33" stroke="#E53935" strokeWidth="1.5" filter="url(#hubGlow)" />
          <circle cx="200" cy="200" r="10" fill="#E53935" />
          <circle cx="200" cy="200" r="5" fill="#ff8080" opacity="0.8" />
        </g>
      </svg>

      {/* Orbit ring — primary */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="hero-orbit-dot relative"
          style={{
            width: "68%",
            height: "68%",
            transformOrigin: "center center",
          }}
        >
          <div
            className="absolute top-0 left-1/2 w-3.5 h-3.5 rounded-full bg-brand-red shadow-[0_0_20px_rgba(229,57,53,0.9)]"
            style={{ transform: "translate(-50%, -50%)" }}
          />
        </div>
      </div>

      {/* Orbit ring — secondary (counter) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="hero-orbit-dot-b relative"
          style={{
            width: "84%",
            height: "84%",
            transformOrigin: "center center",
          }}
        >
          <div
            className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-white/50 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            style={{ transform: "translate(50%, 50%)" }}
          />
        </div>
      </div>

      {/* Floating stat — Latency */}
      <div className="hero-float-a hero-parallax-fast hero-mouse-d3 absolute -left-2 top-[8%] md:left-0 md:top-[12%] z-20">
        <div className="group rounded-2xl border border-white/10 bg-brand-navy-light/90 px-4 py-3 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-brand-red/30 hover:shadow-[0_20px_60px_rgba(229,57,53,0.12)]">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted font-medium">
            Latency
          </p>
          <p className="font-mono text-xl font-semibold text-brand-text tabular-nums">
            6<span className="text-brand-red">.</span>2
            <span className="text-sm text-brand-muted ml-0.5">ms</span>
          </p>
          {/* Mini sparkline */}
          <svg width="56" height="18" viewBox="0 0 56 18" fill="none" className="mt-1.5 opacity-50">
            <polyline points="0,14 10,10 20,12 30,6 40,8 50,3 56,5" stroke="#E53935" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      </div>

      {/* Floating stat — Fiber speed */}
      <div className="hero-float-b hero-parallax-mid hero-mouse-d3 absolute -right-1 top-[22%] md:right-0 md:top-[28%] z-20">
        <div className="group rounded-2xl border border-brand-red/25 bg-brand-navy-elevated/95 px-4 py-3 shadow-[0_20px_60px_rgba(229,57,53,0.12)] transition-all duration-300 hover:border-brand-red/50 hover:shadow-[0_20px_60px_rgba(229,57,53,0.2)]">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted font-medium">
            Fiber
          </p>
          <p className="font-mono text-lg font-semibold text-brand-red tabular-nums">
            1 Gbps
            <span className="text-xs text-brand-muted ml-1">max</span>
          </p>
          {/* Signal bars */}
          <div className="mt-1.5 flex items-end gap-0.5 h-3">
            {[40, 60, 80, 100, 100].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-sm bg-brand-red"
                style={{ height: `${h}%`, opacity: 0.3 + i * 0.14 }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating stat — Uptime */}
      <div className="hero-float-c hero-parallax-slow hero-mouse-d2 absolute left-[10%] bottom-[6%] md:left-[8%] md:bottom-[10%] z-20">
        <div className="group rounded-2xl border border-white/10 bg-brand-navy-light/90 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:border-brand-red/30">
          <p className="text-[10px] uppercase tracking-widest text-brand-muted font-medium">
            Uptime
          </p>
          <p className="font-mono text-xl font-semibold text-brand-text tabular-nums">
            99<span className="text-brand-red">.</span>9%
          </p>
          {/* Small dot indicator row */}
          <div className="mt-1.5 flex gap-0.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-1 w-1 rounded-full"
                style={{ background: i < 9 ? "#E53935" : "rgba(255,255,255,0.2)" }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Speed badge — focal */}
      <div className="hero-speed-badge hero-parallax-fast hero-mouse-d2 absolute right-[6%] bottom-[14%] md:right-[10%] md:bottom-[18%] z-30">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-brand-red/25 blur-xl scale-150" />
          <div className="relative flex h-24 w-24 md:h-28 md:w-28 items-center justify-center rounded-full border-2 border-brand-red/50 bg-brand-navy-mid shadow-[0_0_50px_rgba(229,57,53,0.3)] hover:shadow-[0_0_70px_rgba(229,57,53,0.5)] transition-shadow duration-500">
            <div className="text-center">
              <p className="font-mono text-2xl md:text-3xl font-bold text-brand-text leading-none tabular-nums">
                50
              </p>
              <p className="text-[10px] uppercase tracking-wider text-brand-red font-semibold mt-0.5">
                Mbps
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
