import { useState, useRef, useEffect } from 'react';
import { Plus, Minus, HelpCircle, MessageCircle, MapPin, X, ArrowRight } from 'lucide-react';
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";

const FAQ_DATA = [
  {
    question: "Apakah internet GrahaNet menggunakan fiber optik?",
    answer: "Ya, 100% menggunakan jaringan fiber optik murni dari server pusat hingga ke dalam rumah Anda (FTTH). Hal ini menjamin koneksi yang super cepat dan sangat stabil, bahkan saat cuaca buruk sekalipun.",
  },
  {
    question: "Apakah ada batas kuota pemakaian (FUP)?",
    answer: "Tidak ada sama sekali. Semua paket internet GrahaNet adalah True Unlimited. Anda bebas download, streaming 4K, dan bermain game online sepuasnya tanpa khawatir penurunan kecepatan di akhir bulan.",
  },
  {
    question: "Berapa lama proses pemasangan internet?",
    answer: "Setelah Anda mendaftar dan lokasi dipastikan tercover jaringan kami, teknisi akan menjadwalkan pemasangan secepatnya—umumnya dalam 1x24 jam. Proses instalasi di lokasi hingga internet aktif biasanya memakan waktu 1-2 jam.",
  },
  {
    question: "Apakah tersedia layanan untuk usaha atau kantor?",
    answer: "Tentu. Kami menyediakan layanan internet premium yang dirancang khusus untuk memenuhi kebutuhan bisnis, ruko, UMKM, hingga skala kantor. Hubungi admin untuk mendapatkan penawaran dengan SLA dan prioritas dukungan khusus.",
  },
  {
    question: "Bagaimana jika terjadi gangguan jaringan?",
    answer: "Tim teknisi lokal kami selalu siaga dan merespons laporan gangguan dengan cepat. Cukup laporkan melalui layanan WhatsApp Support kami. Jika kendala tidak bisa diselesaikan secara sistem jarak jauh, teknisi akan segera datang ke lokasi Anda di hari yang sama.",
  },
  {
    question: "Apakah tersedia paket khusus gaming?",
    answer: "Semua paket GrahaNet sudah otomatis dioptimalkan untuk gaming. Kami memastikan latensi (ping) sangat rendah dengan routing prioritas ke server game populer, sehingga Anda terbebas dari masalah lag saat bermain kompetitif.",
  },
  {
    question: "Berapa biaya instalasi dan pemasangan?",
    answer: "Kabar baiknya, pemasangan awal dan instalasi perangkat saat ini GRATIS untuk area yang sudah tercover penuh oleh jaringan kami. Anda hanya perlu membayar biaya langganan untuk bulan pertama secara penuh di depan.",
  },
  {
    question: "Area mana saja yang sudah tercover?",
    answer: "Saat ini jaringan utama kami fokus melayani wilayah Kecamatan Balaraja dan sekitarnya (seperti Desa Saga, Desa Tobat, dan berbagai perumahan serta kampung di area tersebut). Gunakan fitur 'Cek Area' kami untuk melihat detail ketersediaan.",
  },
];

const PAKET_OPTIONS = [
  { value: "10mbps", label: "10 Mbps — Rp 150.000/bln" },
  { value: "20mbps", label: "20 Mbps — Rp 200.000/bln" },
  { value: "30mbps", label: "30 Mbps — Rp 250.000/bln" },
  { value: "50mbps", label: "50 Mbps — Rp 350.000/bln" },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0); // Buka FAQ pertama secara default
  const [showRegModal, setShowRegModal] = useState(false);
  const [showLaporModal, setShowLaporModal] = useState(false);
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [showFaqModal, setShowFaqModal] = useState(false);

  // Smooth Scroll
  const scrollToCoverage = (e) => {
    e.preventDefault();
    const element = document.getElementById('coverage');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // GSAP Animations
  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    initGsap();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".faq-header", { opacity: 0, y: 30, duration: 0.7 }, 0)
        .from(".faq-item", { 
          opacity: 0, 
          y: 20, 
          duration: 0.6, 
          stagger: 0.1 
        }, 0.2)
        .from(".faq-support-card", { 
          opacity: 0, 
          x: 40, 
          duration: 0.8 
        }, 0.3);

    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section id="bantuan" ref={sectionRef} className="py-24 md:py-32 bg-brand-navy relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="pointer-events-none absolute -left-40 top-[20%] h-[500px] w-[500px] rounded-full blur-[160px] bg-brand-red/5" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full blur-[180px] bg-brand-red/5" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="faq-header text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-red/[0.07] rounded-full mb-5 border border-brand-red/20 text-brand-red text-xs font-semibold uppercase tracking-[0.18em]">
            <HelpCircle size={11} />
            Pusat Bantuan
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text leading-tight tracking-tight mb-4">
            Pertanyaan Yang Sering <br className="hidden md:block"/>
            <span className="text-brand-red italic">Diajukan</span>
          </h2>
          <p className="text-brand-muted text-sm md:text-base leading-relaxed">
            Semua informasi yang perlu Anda ketahui sebelum berlangganan. Transparan, jujur, dan jelas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 items-start relative">
          
          {/* --- KIRI: Daftar FAQ --- */}
          <div className="flex flex-col gap-4">
            {FAQ_DATA.slice(0, 4).map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div 
                  key={i} 
                  className={`faq-item rounded-3xl border transition-colors duration-300 overflow-hidden ${
                    isOpen 
                      ? "bg-brand-navy-light/80 border-brand-red/50 shadow-[0_0_20px_rgba(229,57,53,0.1)]" 
                      : "bg-brand-navy-light/40 border-white/[0.08] hover:bg-brand-navy-light/60 hover:border-white/[0.15]"
                  }`}
                >
                  <button 
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex justify-between items-center p-6 md:p-8 text-left group"
                  >
                    <span className={`font-bold text-base md:text-lg transition-colors duration-300 ${isOpen ? "text-white" : "text-slate-200 group-hover:text-white"}`}>
                      {faq.question}
                    </span>
                    <div className={`shrink-0 ml-4 flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 ${
                      isOpen ? "border-brand-red/50 bg-brand-red/10 text-brand-red" : "border-white/[0.15] bg-white/[0.05] text-slate-400 group-hover:border-white/[0.25] group-hover:text-white"
                    }`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px]" : "max-h-0"}`}
                  >
                    <div className="px-6 md:px-8 pb-6 md:pb-8">
                      <p className="text-[15px] leading-relaxed text-slate-300 border-t border-white/[0.1] pt-6">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

                <button
          onClick={() => setShowFaqModal(true)}
          className="
            mt-6
            w-full
            py-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            text-brand-text
            font-semibold
            hover:bg-white/[0.05]
            transition-all
          "
        >
          Lihat Semua FAQ ({FAQ_DATA.length})
        </button>
          </div>

      

          {/* --- KANAN: Sticky Support Card --- */}
          <div className="faq-support-card sticky top-32 bg-brand-navy-elevated/60 backdrop-blur-xl p-6 md:p-7 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-brand-red/15 overflow-hidden group">
            {/* Ambient inner glow */}
            <div className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 bg-brand-red/10 blur-3xl rounded-full transition-opacity duration-500 group-hover:opacity-100 opacity-30" />

            <div className="relative z-10">
              <div className="w-10 h-10 bg-brand-red/10 border border-brand-red/20 rounded-xl flex items-center justify-center mb-5">
                <MessageCircle size={18} className="text-brand-red" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                Butuh Bantuan Langsung?
              </h3>
              <p className="text-brand-muted text-[13px] leading-relaxed mb-6">
                Punya pertanyaan spesifik atau ingin segera memasang internet di rumah? Tim admin kami siap merespons Anda secepatnya.
              </p>
              
              <div className="flex flex-col gap-2.5">
                <button 
                  onClick={() => setShowRegModal(true)}
                  className="w-full flex items-center justify-between bg-brand-red hover:bg-[#ff4f4f] hover:shadow-[0_0_20px_rgba(229,57,53,0.3)] py-3.5 px-5 rounded-xl font-bold text-white text-sm transition-all duration-300 active:scale-[0.98]"
                >
                  Hubungi WhatsApp
                  <ArrowRight size={16} />
                </button>
                <button 
                  onClick={() => setShowLaporModal(true)}
                  className="w-full flex items-center justify-between bg-brand-navy-mid hover:bg-brand-navy-light border border-white/[0.1] hover:border-white/[0.2] py-3.5 px-5 rounded-xl font-bold text-white text-sm transition-all duration-300 active:scale-[0.98]"
                >
                  Lapor Gangguan
                  <ArrowRight size={16} />
                </button>
                <button 
                  onClick={scrollToCoverage}
                  className="w-full flex items-center justify-center gap-2 bg-transparent border border-white/[0.1] hover:bg-white/[0.05] hover:border-white/[0.2] py-3.5 px-5 rounded-xl font-bold text-white text-sm transition-all duration-300"
                >
                  <MapPin size={14} className="text-brand-muted" />
                  Cek Area Saya
                </button>
              </div>

              <p className="text-[10px] font-medium text-brand-muted/70 mt-5 text-center">
                Waktu operasional admin: 08:00 - 21:00 WIB
              </p>
            </div>
          </div>
          

        </div>
        
      </div>

      {showFaqModal && (
  <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
    <div
      className="absolute inset-0 bg-black/70 backdrop-blur-md"
      onClick={() => setShowFaqModal(false)}
    />

    <div
      className="
        relative
        w-full
        max-w-4xl
        max-h-[80vh]
        overflow-y-auto
        bg-brand-navy-light
        border
        border-white/10
        rounded-[32px]
        p-8
      "
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">
          Semua Pertanyaan Umum
        </h3>

        <button
          onClick={() => setShowFaqModal(false)}
          className="
            w-10
            h-10
            rounded-full
            bg-white/5
            flex
            items-center
            justify-center
          "
        >
          <X size={18} />
        </button>
      </div>

      <div className="space-y-4">
        {FAQ_DATA.map((faq, i) => (
          <div
            key={i}
            className="
              border
              border-white/10
              rounded-2xl
              p-5
              bg-white/[0.02]
            "
          >
            <h4 className="font-bold text-white mb-2">
              {faq.question}
            </h4>

            <p className="text-brand-muted">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
)}

      {/* --- MODAL REGISTRASI (Redesigned for Dark Theme) --- */}
      {showRegModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-[#081326]/80 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setShowRegModal(false)}
          />
          <div className="relative bg-brand-navy-light border border-white/[0.1] w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center p-6 md:p-8 border-b border-white/[0.05]">
              <div className="w-10"></div>
              <h3 className="text-xl font-bold text-brand-text tracking-tight">Kirim Pesan WhatsApp</h3>
              <button 
                onClick={() => setShowRegModal(false)} 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.05] text-brand-muted hover:text-brand-text hover:bg-brand-red/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            
            <form className="p-6 md:p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama Anda" 
                  className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text placeholder-brand-muted/50 outline-none transition-all shadow-inner" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Alamat Lengkap</label>
                <textarea 
                  rows="2" 
                  placeholder="Contoh: Kp. Saga, RT 01/02..." 
                  className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text placeholder-brand-muted/50 outline-none transition-all shadow-inner resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">Minat Paket</label>
                <select className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text outline-none transition-all appearance-none cursor-pointer">
                  <option value="" disabled selected>Pilih paket yang diinginkan...</option>
                  {PAKET_OPTIONS.map(opt => <option key={opt.value} value={opt.value} className="bg-brand-navy-mid">{opt.label}</option>)}
                </select>
              </div>
              
              <div className="bg-brand-red/10 border border-brand-red/20 p-4 rounded-xl mt-6 flex gap-3">
                <MessageCircle size={16} className="text-brand-red mt-0.5 shrink-0" />
                <p className="text-xs leading-relaxed text-brand-muted">
                  Dengan mengklik tombol di bawah, Anda akan langsung dialihkan ke aplikasi WhatsApp dengan template pesan yang sudah terisi otomatis.
                </p>
              </div>

              <button 
                type="submit" 
                className="w-full flex justify-center items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] mt-4 active:scale-[0.98]"
              >
                <MessageCircle size={18} className="fill-white" />
                Lanjut ke WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL LAPOR GANGGUAN (Restored) --- */}
      {showLaporModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-[#081326]/80 backdrop-blur-md transition-opacity duration-300" 
            onClick={() => setShowLaporModal(false)}
          />
          <div className="relative bg-brand-navy-light border border-white/[0.1] w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-center p-6 md:p-8 border-b border-white/[0.05]">
              <div className="w-10"></div>
              <h3 className="text-xl font-bold text-brand-text tracking-tight">Lapor Gangguan</h3>
              <button 
                onClick={() => setShowLaporModal(false)} 
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/[0.05] text-brand-muted hover:text-brand-text hover:bg-brand-red/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            
            <form className="p-6 md:p-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="bg-brand-navy-mid border border-white/[0.05] p-4 rounded-xl">
                <p className="text-sm text-brand-muted leading-relaxed">
                  Isi form ini biar admin bisa langsung follow-up. Semakin jelas kronologinya, semakin cepat ditangani.
                </p>
              </div>

              <div>
                <input 
                  type="text" 
                  placeholder="Nama kamu" 
                  className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text placeholder-brand-muted/50 outline-none transition-all shadow-inner" 
                />
              </div>
              <div>
                <input 
                  type="text" 
                  placeholder="Alamat / Patokan" 
                  className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text placeholder-brand-muted/50 outline-none transition-all shadow-inner" 
                />
              </div>
              <div>
                <select className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text outline-none transition-all appearance-none cursor-pointer">
                  <option value="" disabled selected>Pilih Kendala...</option>
                  <option value="los_merah" className="bg-brand-navy-mid">Lampu LOS Merah</option>
                  <option value="lemot" className="bg-brand-navy-mid">Koneksi Lambat (Lemot)</option>
                  <option value="mati_total" className="bg-brand-navy-mid">Mati Total / Tidak Bisa Konek</option>
                </select>
              </div>
              <div>
                <textarea 
                  rows="3" 
                  placeholder="Kronologi singkat (Contoh: Sejak jam 19.30 LOS merah...)" 
                  className="w-full px-5 py-3.5 bg-brand-navy-mid border border-white/[0.1] focus:border-brand-red focus:ring-1 focus:ring-brand-red rounded-xl text-brand-text placeholder-brand-muted/50 outline-none transition-all shadow-inner resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full flex justify-center items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl transition-all shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] mt-4 active:scale-[0.98]"
              >
                <MessageCircle size={18} className="fill-white" />
                Kirim ke WhatsApp
              </button>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}