import { useState, useEffect, useRef } from 'react';
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { Wifi, DownloadCloud, UploadCloud, Zap, Activity } from 'lucide-react';

const PAKET_DATA = [
  {
    id: 1,
    speed: 10,
    label: "PAKET 10 Mbps",
    ping: 12,
    jitter: 3,
    packetLoss: 0.0,
    variance: 1.5,
    pingVariance: 2,
    jitterVariance: 0.8,
    packetLossVariance: 0.0,
  },
  {
    id: 2,
    speed: 20,
    label: "PAKET 20 Mbps",
    ping: 9,
    jitter: 2,
    packetLoss: 0.0,
    variance: 2.5,
    pingVariance: 1.5,
    jitterVariance: 0.6,
    packetLossVariance: 0.0,
    popular: true,
  },
  {
    id: 3,
    speed: 30,
    label: "PAKET 30 Mbps",
    ping: 6,
    jitter: 1,
    variance: 3,
    packetLoss: 0.0,
    pingVariance: 1,
    jitterVariance: 0.4,
    packetLossVariance: 0.0,
  },
  {
    id: 4,
    speed: 50,
    label: "PAKET 50 Mbps",
    ping: 4,
    jitter: 1,
    variance: 4,
    packetLoss: 0.0,
    pingVariance: 0.8,
    jitterVariance: 0.3,
    packetLossVariance: 0.0,
  },
];

const MAX_SPEED = 50;

function PaketCard({ paket }) {
  const [metrics, setMetrics] = useState({
    download: paket.speed,
    upload: paket.speed * 0.85, // Scale upload down slightly for realism
    ping: paket.ping,
    jitter: paket.jitter,
    packetLoss: paket.packetLoss,
    phase: Math.random() * Math.PI * 2,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        let phase = (prev.phase + 0.02) % (2 * Math.PI);

        const download = paket.speed + Math.sin(phase) * paket.variance;
        const upload = (paket.speed * 0.85) + Math.sin(phase * 0.9) * (paket.variance * 0.8);
        const ping = paket.ping + Math.sin(phase * 0.7) * paket.pingVariance;
        const jitter = paket.jitter + Math.sin(phase * 1.3) * paket.jitterVariance;
        const packetLoss = paket.packetLoss + Math.sin(phase * 1.1) * paket.packetLossVariance;

        return {
          download: Math.max(0.1, download),
          upload: Math.max(0.1, upload),
          ping: Math.max(1, ping),
          jitter: Math.max(0.1, jitter),
          packetLoss: Math.max(0, packetLoss),
          phase: phase,
        };
      });
    }, 80);

    return () => clearInterval(interval);
  }, [paket]);

  const downloadBarWidth = (metrics.download / MAX_SPEED) * 100;
  const uploadBarWidth = (metrics.upload / MAX_SPEED) * 100;

  return (
    <div className={`ss-card rounded-3xl p-6 border transition-[transform,box-shadow,border-color,background-color] duration-300 ${
      paket.popular
        ? 'bg-brand-navy-elevated/50 border-brand-red/30 shadow-[0_0_40px_rgba(229,57,53,0.12)] hover:border-brand-red/60 hover:shadow-[0_0_50px_rgba(229,57,53,0.2)]'
        : 'bg-brand-navy-light/30 backdrop-blur-xl border-white/[0.07] hover:bg-brand-navy-light/50 hover:border-brand-red/30 hover:shadow-[0_0_30px_rgba(229,57,53,0.1)]'
    }`}>
      {/* Background Glow for Popular */}
      {paket.popular && (
         <div className="pointer-events-none absolute -top-10 -right-10 h-[200px] w-[200px] rounded-full blur-[60px] bg-brand-red/10" />
      )}
      
      {/* Header */}
      <div className="relative z-10 mb-6 pb-4 border-b border-white/[0.06]">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-brand-text text-sm md:text-base">
              {paket.label}
            </h3>
            <p className="text-xs text-brand-muted mt-1 font-mono">
              <span className="text-brand-red mr-1">↑</span> {paket.speed} Mbps
            </p>
          </div>
          {paket.popular && (
            <span className="flex items-center gap-1.5 rounded-full border border-brand-red/30 bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-red">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-red" />
              Populer
            </span>
          )}
        </div>
      </div>

      {/* Download Section */}
      <div className="relative z-10 mb-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <DownloadCloud size={14} className="text-brand-red" />
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">
              Download
            </span>
          </div>
          <span className="font-mono text-sm font-bold text-brand-text">
            {metrics.download.toFixed(1)} 
            <span className="text-xs text-brand-muted ml-1">Mbps</span> 
          </span>
        </div>
        <div className="w-full h-2 bg-white/[0.05] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-linear"
            style={{
              width: `${downloadBarWidth}%`,
              background: 'linear-gradient(90deg, rgba(229,57,53,0.5), rgba(229,57,53,1))',
            }}
          />
        </div>
      </div>

      {/* Upload Section */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <UploadCloud size={14} className="text-brand-red/70" />
            <span className="text-xs font-bold text-brand-muted uppercase tracking-wider">
              Upload
            </span>
          </div>
          <span className="font-mono text-sm font-bold text-brand-text">
            {metrics.upload.toFixed(1)} 
            <span className="text-xs text-brand-muted ml-1">Mbps</span> 
          </span>
        </div>
        <div className="w-full h-2 bg-white/[0.05] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-75 ease-linear"
            style={{
              width: `${uploadBarWidth}%`,
              background: 'linear-gradient(90deg, rgba(229,57,53,0.3), rgba(229,57,53,0.7))',
            }}
          />
        </div>
      </div>

      {/* Metrics Row */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 pt-4 border-t border-white/[0.06]">
        {/* Ping */}
        <div className="bg-white/[0.03] border border-white/[0.04] rounded-xl p-3 flex flex-col items-center justify-center transition-colors hover:bg-white/[0.05]">
          <p className="text-[9px] font-bold text-brand-muted uppercase tracking-widest mb-1.5 flex items-center gap-1">
             <Zap size={10} className="text-amber-400" /> Ping
          </p>
          <p className="font-mono text-base md:text-lg font-bold text-brand-text leading-none">
            {metrics.ping.toFixed(1)}
            <span className="text-[10px] text-brand-muted ml-0.5">ms</span>
          </p>
        </div>

        {/* Jitter */}
        <div className="bg-white/[0.03] border border-white/[0.04] rounded-xl p-3 flex flex-col items-center justify-center transition-colors hover:bg-white/[0.05]">
          <p className="text-[9px] font-bold text-brand-muted uppercase tracking-widest mb-1.5 flex items-center gap-1">
             <Activity size={10} className="text-emerald-400" /> Jitter
          </p>
          <p className="font-mono text-base md:text-lg font-bold text-brand-text leading-none">
            {metrics.jitter.toFixed(1)}
            <span className="text-[10px] text-brand-muted ml-0.5">ms</span>
          </p>
        </div>

        {/* Packet Loss */}
        <div className="bg-white/[0.03] border border-white/[0.04] rounded-xl p-3 flex flex-col items-center justify-center transition-colors hover:bg-white/[0.05]">
          <p className="text-[9px] font-bold text-brand-muted uppercase tracking-widest mb-1.5 flex items-center gap-1">
             <Wifi size={10} className="text-brand-muted" /> Loss
          </p>
          <p className="font-mono text-base md:text-lg font-bold text-brand-text leading-none">
            {metrics.packetLoss?.toFixed(2) || "0.00"}
            <span className="text-[10px] text-brand-muted ml-0.5">%</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SpeedSimulator() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    initGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".ss-header", { opacity: 0, y: 30, duration: 0.7 }, 0)
        .from(".ss-card", { 
          opacity: 0, 
          y: 40, 
          scale: 0.95,
          duration: 0.8, 
          stagger: 0.15 
        }, 0.2)
        .from(".ss-info", { opacity: 0, y: 20, duration: 0.6 }, 0.8);

      // Ambient orb float
      gsap.to(".ss-orb", {
        y: -24, x: 12,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 3 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section 
      ref={sectionRef} 
      id="simulator" 
      className="py-24 md:py-32 bg-brand-navy relative overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="ss-orb pointer-events-none absolute -left-[10%] top-[10%] h-[500px] w-[500px] rounded-full blur-[150px]"
        style={{ background: "rgba(229,57,53,0.06)" }} />
      <div className="ss-orb pointer-events-none absolute -right-[10%] bottom-[5%] h-[600px] w-[600px] rounded-full blur-[160px]"
        style={{ background: "rgba(229,57,53,0.05)" }} />

      {/* Grid Texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }} />

      <div className="relative z-10 container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="ss-header text-center mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-brand-red/[0.07] rounded-full mb-5 border border-brand-red/20 text-brand-red text-xs font-semibold uppercase tracking-[0.18em]">
            <Activity size={11} />
            Network Visual
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text leading-tight tracking-tight mb-4">
            Bandingkan Semua Paket <span className="text-brand-red italic">Secara Real-Time</span>
          </h2>
          <p className="text-brand-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Lihat simulasi performa setiap paket dengan animasi real-time. Download, upload, ping, dan jitter semuanya berjalan bersamaan.
          </p>
        </div>

        {/* Grid Paket */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {PAKET_DATA.map((paket) => (
            <PaketCard key={paket.id} paket={paket} />
          ))}
        </div>

        {/* Info Footer */}
        <div className="ss-info bg-brand-navy-light/30 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/[0.06] shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            <div className="flex gap-4">
               <div className="mt-1 flex shrink-0 h-10 w-10 items-center justify-center rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red">
                 <DownloadCloud size={18} />
               </div>
               <div>
                 <h4 className="font-bold text-brand-text mb-1 tracking-wide">
                   Download
                 </h4>
                 <p className="text-sm text-brand-muted leading-relaxed">
                   Kecepatan download (menerima data dari server ke perangkat Anda)
                 </p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="mt-1 flex shrink-0 h-10 w-10 items-center justify-center rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red">
                 <UploadCloud size={18} />
               </div>
               <div>
                 <h4 className="font-bold text-brand-text mb-1 tracking-wide">
                   Upload
                 </h4>
                 <p className="text-sm text-brand-muted leading-relaxed">
                   Kecepatan upload (mengirim data dari perangkat ke internet)
                 </p>
               </div>
            </div>
            <div className="flex gap-4">
               <div className="mt-1 flex shrink-0 h-10 w-10 items-center justify-center rounded-xl bg-brand-red/10 border border-brand-red/20 text-brand-red">
                 <Zap size={18} />
               </div>
               <div>
                 <h4 className="font-bold text-brand-text mb-1 tracking-wide">
                   Ping & Jitter
                 </h4>
                 <p className="text-sm text-brand-muted leading-relaxed">
                   Latency untuk responsiveness, jitter untuk stabilitas koneksi
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
