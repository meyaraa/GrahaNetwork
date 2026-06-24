import { useRef, useEffect } from 'react';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { gsap, initGsap } from "../motion/gsap.config";
import { useReducedMotion } from "../hooks/useReducedMotion";

const REVIEWS = [
  {
    id: 1,
    name: "Budi Utami",
    area: "Saga, Balaraja",
    role: "Ibu Rumah Tangga",
    text: "Semenjak pasang Graha Network, anak-anak sekolah online lancar dan saya bisa streaming drakor tanpa buffering sama sekali. Harganya pas banget di dompet keluarga!",
  },
  {
    id: 2,
    name: "Rian Sanjaya",
    area: "Perum Graha Hijau",
    role: "Software Engineer",
    text: "Ping-nya stabil banget buat mabar game online pas malam, siang dipakai WFH juga gak pernah putus. Layanan teknis dari tim Graha Network juga gercep lewat WhatsApp.",
  },
  {
    id: 3,
    name: "Citra Dewi",
    area: "Tobat, Balaraja",
    role: "Pemilik UMKM",
    text: "Sangat membantu untuk operasional bisnis toko online saya. Unggah produk dan live streaming jualan lancar seharian karena upload-download-nya simetris.",
  },
  {
    id: 4,
    name: "Ahmad Fauzi",
    area: "Kp Tegal Murni",
    role: "Wiraswasta",
    text: "Udah coba berbagai ISP, tapi baru di Graha Network ngerasa puas. Internetnya unlimited beneran, gak ada FUP yang bikin lemot di akhir bulan. Mantap pokoknya!",
  },
  {
    id: 5,
    name: "Siti Nurhaliza",
    area: "Perum Pesona",
    role: "Pelajar",
    text: "Awalnya ragu karena harganya terjangkau, eh ternyata kualitasnya juara. Buat nonton YouTube sekeluarga bareng-bareng di Smart TV tetep jernih kualitas 1080p.",
  },
  {
    id: 6,
    name: "Hendra Kusuma",
    area: "Kp Cariu",
    role: "Karyawan Swasta",
    text: "Teknisinya ramah dan rapi kerjanya pas instalasi. Waktu ada kendala kabel ketarik pohon, langsung datang hari itu juga buat benerin. Salut buat pelayanannya.",
  },
  {
    id: 7,
    name: "Maya Sari",
    area: "Perum Grand Harmoni",
    role: "Content Creator",
    text: "Sebagai kreator pemula, koneksi upload yang kencang sangat krusial. Pakai paket 30 Mbps dari Graha bener-bener nolong banget buat kirim file video gede ke klien.",
  },
  {
    id: 8,
    name: "Dimas Aditya",
    area: "Kp Hauan",
    role: "Gamer Kompetitif",
    text: "Cuaca hujan deras angin kencang pun koneksi tetep nyala stabil. Beda banget sama provider sebelah yang sering banget gangguan kalau lagi hujan besar.",
  },
  {
    id: 9,
    name: "Putri Amelia",
    area: "Kp Kubang",
    role: "Guru Sekolah",
    text: "Pembayaran bulanan gampang banget, tinggal transfer. Plus adminnya fast respon kalau kita nanya-nanya. Terasa banget diprioritaskan sebagai pelanggan setia.",
  },
];

const ReviewCard = ({ review }) => {
  return (
    <div className="relative flex flex-col justify-between w-[300px] md:w-[360px] h-[240px] shrink-0 rounded-3xl border border-white/[0.06] bg-brand-navy-light/40 p-6 md:p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/30 hover:bg-brand-navy-light/60 hover:shadow-[0_12px_40px_rgba(229,57,53,0.12)] group">
      
      {/* Decorative Quote Icon */}
      <div className="absolute top-6 right-6 text-white/[0.04] transition-colors duration-300 group-hover:text-brand-red/10">
        <Quote size={48} strokeWidth={1} />
      </div>

      <div className="relative z-10">
        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-brand-red text-brand-red" />
          ))}
        </div>

        {/* Text */}
        <p className="text-sm md:text-[15px] leading-relaxed text-brand-muted line-clamp-4">
          "{review.text}"
        </p>
      </div>

      {/* User Info */}
      <div className="relative z-10 flex items-center gap-3 mt-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red/10 border border-brand-red/20 font-bold text-brand-red shadow-inner">
          {review.name.charAt(0)}
        </div>
        <div>
          <h4 className="text-sm font-bold text-brand-text tracking-wide">
            {review.name}
          </h4>
          <p className="text-[11px] font-medium text-brand-muted mt-0.5 flex items-center gap-1.5">
            <span className="text-brand-red/80">{review.role}</span>
            <span className="w-1 h-1 rounded-full bg-white/[0.15]"></span>
            {review.area}
          </p>
        </div>
      </div>
    </div>
  );
};

const MarqueeRow = ({ items, reverse = false, duration = 40 }) => {
  return (
    <div className="marquee-container flex overflow-hidden w-full relative py-2">
      <div 
        className={`flex gap-4 md:gap-6 w-max ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {/* Double the items to create the seamless infinite loop */}
        {[...items, ...items].map((review, i) => (
          <ReviewCard key={`${review.id}-${i}`} review={review} />
        ))}
      </div>
    </div>
  );
};

export default function Testimonials() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Create different row arrays to stagger the cards visually
  const row1 = [...REVIEWS.slice(0, 9)];
  const row2 = [...REVIEWS.slice(3, 9), ...REVIEWS.slice(0, 3)];
  const row3 = [...REVIEWS.slice(6, 9), ...REVIEWS.slice(0, 6)];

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

      tl.from(".ts-header", { opacity: 0, y: 30, duration: 0.8 }, 0)
        .from(".ts-row", { 
          opacity: 0, 
          y: 20, 
          duration: 1, 
          stagger: 0.2 
        }, 0.2);

    }, sectionRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section 
      ref={sectionRef} 
      id="testimonials" 
      className="py-24 md:py-32 bg-[#081326] relative overflow-hidden"
    >
      {/* Edge Gradients for Marquee Fading */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-20 w-16 md:w-48 bg-gradient-to-r from-[#081326] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-16 md:w-48 bg-gradient-to-l from-[#081326] to-transparent" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 mb-16">
        {/* Header */}
        <div className="ts-header text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-brand-red/[0.07] rounded-full mb-5 border border-brand-red/20 text-brand-red text-xs font-semibold uppercase tracking-[0.18em]">
            <MessageSquare size={11} />
            Kisah Pelanggan
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-text leading-tight tracking-tight mb-4">
            Dipercaya Oleh Ribuan <br className="hidden md:block" />
            <span className="text-brand-red italic">Keluarga & UMKM</span>
          </h2>
          <p className="text-brand-muted text-sm md:text-base leading-relaxed">
            Lebih dari sekadar angka kecepatan. Kami memberikan pengalaman internet 
            tanpa batas kuota yang andal untuk mendukung produktivitas dan hiburan Anda.
          </p>
        </div>
      </div>

      {/* Marquee Rows */}
      <div className="relative z-10 flex flex-col gap-4 md:gap-6 w-full transform -rotate-1 md:-rotate-2 scale-[1.02]">
        <div className="ts-row">
          <MarqueeRow items={row1} duration={65} />
        </div>
      </div>

    </section>
  );
}