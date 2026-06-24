import { useRef, useEffect } from 'react';
import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function BottomCTA() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Smooth Scroll
  const scrollToCoverage = (e) => {
    e.preventDefault();
    const element = document.getElementById('coverage');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return undefined;
    initGsap();

    const ctx = gsap.context(() => {
      gsap.from(".cta-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-brand-navy relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[160px] opacity-70 pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="bg-brand-navy-elevated/40 backdrop-blur-xl rounded-[2.5rem] border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-10 md:p-16 lg:p-20 text-center overflow-hidden relative">
          
          {/* Inner ambient glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/15 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-red/10 blur-[100px] rounded-full pointer-events-none" />

          <h2 className="cta-content text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Siap Beralih ke Internet Fiber <br className="hidden md:block"/>
            <span className="text-brand-red">yang Lebih Stabil?</span>
          </h2>
          
          <p className="cta-content text-brand-muted text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dengan ratusan keluarga dan pelaku usaha yang telah menikmati koneksi internet tanpa batas, tanpa FUP, dan dukungan teknis super cepat.
          </p>
          
          <div className="cta-content flex flex-col sm:flex-row justify-center items-center gap-4">
            <a 
              href="https://wa.me/6285218252058?text=Halo%20Admin%20GrahaNet%2C%20saya%20tertarik%20untuk%20pasang%20internet%20baru."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-red hover:bg-[#ff4f4f] text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(229,57,53,0.3)] hover:shadow-[0_0_30px_rgba(229,57,53,0.5)] active:scale-[0.98]"
            >
              <MessageCircle size={18} />
              Daftar via WhatsApp
            </a>
            
            <button 
              onClick={scrollToCoverage}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent hover:bg-white/[0.05] border border-white/[0.15] hover:border-white/[0.3] text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 active:scale-[0.98]"
            >
              <MapPin size={18} className="text-brand-muted" />
              Cek Ketersediaan Area
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}