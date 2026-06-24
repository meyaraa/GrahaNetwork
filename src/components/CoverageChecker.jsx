import { useState, useRef, useEffect } from 'react';
import { MapPin, Search, CheckCircle2, MessageCircle, ExternalLink, Home, AlertTriangle } from 'lucide-react';
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";

const COVERED_DATA = {
  kecamatan: "Balaraja",
  kabupaten: "Tangerang",
  desa: ["Saga", "Tobat"],
  perumahan: [
    "Perum Graha Hijau",
    "Perum Pesona",
    "Perum Grand Harmoni",
    "Perum Bumi Asri",
  ],
  kampung: [
    "Kp Tegal Murni",
    "Kp Cariu",
    "Kp Hauan",
    "Kp Saga",
    "Kp Pekong",
    "Kp Kepuh",
    "Kp Gelebeg",
    "Kp Cimasuk",
    "Kp Hauan Tegal",
    "Kp Leweng Gede",
    "Kp Kalijodo",
    "Kp Kubang",
    "Kp Iwul",
  ],
};

const ALL_TERMS = [
  ...COVERED_DATA.perumahan,
  ...COVERED_DATA.kampung,
  ...COVERED_DATA.desa,
  COVERED_DATA.kecamatan,
  COVERED_DATA.kabupaten,
];

export default function CoverageChecker() {
  const [searchQuery, setSearchQuery] = useState('');
  const [checkResult, setCheckResult] = useState(null); // 'available' | 'unavailable' | null
  const [matchedLocation, setMatchedLocation] = useState('');
  
  const sectionRef = useRef(null);
  const listCardRef = useRef(null);
  const itemRefs = useRef({});
  const reduceMotion = useReducedMotion();

  // Scroll Reveal Animations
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

      tl.from(".cov-header", { opacity: 0, y: 30, duration: 0.7 }, 0)
        .from(".cov-card-left", { opacity: 0, x: -30, duration: 0.7, stagger: 0.15 }, 0.2)
        .from(".cov-card-right", { opacity: 0, x: 30, duration: 0.7 }, 0.35);
        
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const resetAll = () => {
    setCheckResult(null);
    setMatchedLocation('');
  };

  const handleCheck = (e) => {
    e?.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;

    const matched = ALL_TERMS.find(
      (term) =>
        term.toLowerCase().includes(q) || q.includes(term.toLowerCase())
    );

    if (matched) {
      setCheckResult('available');
      setMatchedLocation(matched);

      // Scroll list card ke item yang cocok
      setTimeout(() => {
        const card = listCardRef.current;
        const el = itemRefs.current[matched];
        if (card && el) {
          const top = el.offsetTop - card.offsetTop - 16;
          card.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 100);
    } else {
      setCheckResult('unavailable');
      setMatchedLocation('');
    }
  };

  const waAvailable = `https://wa.me/6285218252058?text=Halo%20Mayang%2C%20area%20saya%20${encodeURIComponent(matchedLocation)}%20tercover.%20Ingin%20pasang%20WiFi.`;
  const waUnavailable = `https://wa.me/6285218252058?text=Halo%20Admin%2C%20mau%20cek%20jalur%20WiFi%20manual%20untuk%20lokasi%3A%20${encodeURIComponent(searchQuery)}`;

  const LocationItem = ({ name, icon: Icon }) => {
    const isHit =
      checkResult === 'available' &&
      matchedLocation.toLowerCase() === name.toLowerCase();

    return (
      <li
        ref={(el) => (itemRefs.current[name] = el)}
        className={`flex items-center gap-2.5 text-xs px-3 py-2.5 rounded-xl border transition-all duration-300 ${
          isHit
            ? 'bg-brand-red/10 border-brand-red/30 text-brand-red font-bold shadow-[0_0_15px_rgba(229,57,53,0.15)]'
            : 'bg-white/[0.03] border-white/[0.05] text-brand-muted hover:bg-white/[0.06] hover:border-white/[0.1]'
        }`}
      >
        <Icon
          size={14}
          className={`shrink-0 ${isHit ? 'text-brand-red' : 'text-brand-muted/50'}`}
        />
        {name}
      </li>
    );
  };

  return (
    <section 
      ref={sectionRef} 
      id="coverage" 
      className="py-10 md:py-20 bg-brand-navy relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute left-0 top-[20%] h-[600px] w-[600px] rounded-full blur-[180px] bg-brand-red/5" />
      <div className="pointer-events-none absolute right-0 bottom-[10%] h-[500px] w-[500px] rounded-full blur-[150px] bg-brand-red/5" />
      
      <div className="relative z-10 container mx-auto px-6 max-w-7xl">

        {/* ── Header ── */}
        <div className="cov-header text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-brand-red/[0.07] rounded-full mb-5 border border-brand-red/20 text-brand-red text-xs font-semibold uppercase tracking-[0.18em]">
            <MapPin size={11} />
            Layanan Area
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text leading-tight tracking-tight mb-4">
            Cek Jaringan & <span className="text-brand-red italic">Lokasi</span>
          </h2>
          <p className="text-brand-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Ketik nama desa, kampung, atau perumahan Anda untuk memastikan apakah
            jaringan serat optik Graha Network sudah menjangkau lokasi Anda.
          </p>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6 items-start">

          {/* ── KIRI: Pencarian & List ── */}
          <div className="flex flex-col gap-6">

            {/* Search Card */}
            <div className="cov-card-left bg-brand-navy-light/40 backdrop-blur-xl border border-white/[0.07] rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
              <div className="pointer-events-none absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              <h3 className="text-lg font-bold text-brand-text mb-2 flex items-center gap-2.5">
                <Search size={20} className="text-brand-red" />
                Masukkan Lokasi Anda
              </h3>
              <p className="text-sm text-brand-muted mb-6">
                Contoh:{' '}
                <span className="font-medium text-brand-text">Saga</span>,{' '}
                <span className="font-medium text-brand-text">Graha Hijau</span>,{' '}
                atau{' '}
                <span className="font-medium text-brand-text">Kp Iwul</span>.
              </p>

              <form onSubmit={handleCheck} className="space-y-4">
                <div className="relative flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Ketik nama kampung/perumahan..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (checkResult) resetAll();
                      }}
                      className="w-full pl-11 pr-4 py-3.5 bg-brand-navy-mid/60 border border-white/[0.08] rounded-2xl text-sm text-brand-text placeholder-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-red/50 focus:border-brand-red/50 focus:bg-brand-navy-mid transition-all shadow-inner"
                    />
                    <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted/50" />
                  </div>
                  <button
                    type="submit"
                    className="px-5 bg-brand-red text-white rounded-2xl hover:bg-[#ff4f4f] hover:shadow-[0_0_20px_rgba(229,57,53,0.3)] transition-all flex items-center justify-center shrink-0"
                  >
                    <Search size={18} />
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-brand-navy font-bold py-3.5 rounded-2xl hover:bg-slate-100 transition-colors shadow-[0_4px_14px_rgba(255,255,255,0.1)] hover:shadow-[0_4px_20px_rgba(255,255,255,0.15)] active:scale-[0.98]"
                >
                  Cek Status Cakupan
                </button>
              </form>

              {/* Result: Available */}
              <div className={`mt-5 overflow-hidden transition-all duration-500 ease-out ${checkResult === 'available' ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                {checkResult === 'available' && (
                  <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl relative overflow-hidden">
                    <div className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 blur-xl rounded-full" />
                    <div className="flex gap-3.5 relative z-10">
                      <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400">
                        <CheckCircle2 size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-400 text-sm mb-1">
                          Area Tercover!
                        </h4>
                        <p className="text-xs text-brand-muted leading-relaxed">
                          Lokasi <span className="font-bold text-brand-text">{matchedLocation}</span> sudah terlayani jaringan Graha Network.
                        </p>
                        <a
                          href={waAvailable}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold bg-[#25D366] text-white px-4 py-2.5 rounded-xl hover:bg-[#20bd5a] hover:shadow-[0_0_15px_rgba(37,211,102,0.4)] transition-all"
                        >
                          <MessageCircle size={14} className="fill-white" />
                          Hubungi Mayang (Daftar)
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Result: Unavailable */}
              <div className={`mt-5 overflow-hidden transition-all duration-500 ease-out ${checkResult === 'unavailable' ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                {checkResult === 'unavailable' && (
                  <div className="p-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl relative overflow-hidden">
                     <div className="pointer-events-none absolute -right-6 -top-6 w-24 h-24 bg-amber-500/10 blur-xl rounded-full" />
                    <div className="flex gap-3.5 relative z-10">
                      <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/20 text-amber-400">
                        <AlertTriangle size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-amber-400 text-sm mb-1">
                          Belum Terdeteksi
                        </h4>
                        <p className="text-xs text-brand-muted leading-relaxed">
                          Lokasi belum ada di database kami. Tim kami bisa mengecek jalur tiang secara manual.
                        </p>
                        <a
                          href={waUnavailable}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold bg-amber-500 text-brand-navy px-4 py-2.5 rounded-xl hover:bg-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all"
                        >
                          <MessageCircle size={14} className="fill-brand-navy" />
                          Kirim Lokasi ke WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* List Card */}
            <div
              ref={listCardRef}
              className="cov-card-left bg-brand-navy-light/40 backdrop-blur-xl border border-white/[0.07] rounded-3xl p-6 md:p-8 shadow-xl max-h-80 overflow-y-auto scroll-smooth custom-scrollbar"
            >
              <div className="mb-6">
                <p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase mb-3 flex items-center gap-2">
                  <Home size={12} className="text-brand-red/70" /> Perumahan
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COVERED_DATA.perumahan.map((name) => (
                    <LocationItem key={name} name={name} icon={Home} />
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-widest text-brand-muted uppercase mb-3 flex items-center gap-2">
                  <MapPin size={12} className="text-brand-red/70" /> Kampung
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COVERED_DATA.kampung.map((name) => (
                    <LocationItem key={name} name={name} icon={MapPin} />
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ── KANAN: Peta ── */}
          <div className="cov-card-right bg-brand-navy-light/40 backdrop-blur-xl border border-white/[0.07] rounded-3xl p-6 md:p-8 shadow-xl h-full flex flex-col">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-brand-red uppercase mb-1 block">
                  Map Preview
                </span>
                <h3 className="text-base font-bold text-brand-text">
                  Kec. Balaraja, Tangerang
                </h3>
              </div>
              <a
                href="https://www.google.com/maps?q=Kecamatan+Balaraja,+Kabupaten+Tangerang"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-text border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5 rounded-xl hover:bg-white/[0.08] hover:border-white/[0.15] transition-colors whitespace-nowrap shrink-0"
              >
                Buka Maps <ExternalLink size={12} />
              </a>
            </div>

            {/* Map Frame */}
            <div className="flex-1 min-h-[300px] md:min-h-[420px] rounded-2xl overflow-hidden border border-white/[0.05] relative bg-brand-navy-mid">
              <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl z-10" />
              <iframe
                title="Peta Kecamatan Balaraja"
                className="w-full h-full border-0 absolute inset-0"
                style={{ filter: "invert(90%) hue-rotate(180deg) brightness(85%) contrast(85%)" }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Kecamatan%20Balaraja,%20Kabupaten%20Tangerang&t=&z=13&ie=UTF8&iwloc=&output=embed"
              />
            </div>

            <p className="text-[11px] text-brand-muted mt-5 text-center px-4">
              <span className="text-brand-red">*</span> Cakupan aktif meliputi area Desa Saga & Desa Tobat, Kec. Balaraja.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
