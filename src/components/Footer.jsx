import { MapPin, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  // Smooth scroll handler for anchor links
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050B14] text-slate-300 border-t border-white/[0.05]">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-extrabold shadow-[0_0_15px_rgba(229,57,53,0.4)]">
                G
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Graha Network
              </span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed mb-6 max-w-xs">
              Solusi internet fiber optik unlimited tanpa FUP untuk rumah dan bisnis. Memberikan koneksi stabil dan layanan pelanggan prioritas untuk area Balaraja dan sekitarnya.
            </p>
          </div>
          
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Navigation */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2">
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Akses Cepat</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li>
                <a href="#features" onClick={(e) => handleScroll(e, 'features')} className="text-brand-muted hover:text-brand-red transition-colors duration-300">
                  Layanan & Fitur
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')} className="text-brand-muted hover:text-brand-red transition-colors duration-300">
                  Paket Internet
                </a>
              </li>
              <li>
                <a href="#coverage" onClick={(e) => handleScroll(e, 'coverage')} className="text-brand-muted hover:text-brand-red transition-colors duration-300">
                  Cek Area
                </a>
              </li>
              <li>
                <a href="#bantuan" onClick={(e) => handleScroll(e, 'bantuan')} className="text-brand-muted hover:text-brand-red transition-colors duration-300">
                  Pusat Bantuan
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 md:col-span-4 lg:col-span-4">
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Hubungi Kami</h4>
            <ul className="space-y-5 text-sm">
              <li>
                <a href="https://wa.me/6285218252058" target="_blank" rel="noreferrer" className="flex items-start gap-3 group">
                  <MessageCircle size={18} className="text-brand-muted group-hover:text-brand-red transition-colors shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-brand-muted group-hover:text-white transition-colors leading-snug">
                      WhatsApp Support
                    </span>
                    <span className="block font-bold text-white mt-1">0852 - 1825 - 2058</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:support@grahanetwork.com" className="flex items-start gap-3 group">
                  <Mail size={18} className="text-brand-muted group-hover:text-brand-red transition-colors shrink-0 mt-0.5" />
                  <span className="block text-brand-muted group-hover:text-white transition-colors leading-snug">
                    support@grahanetwork.com
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-muted shrink-0 mt-0.5" />
                <span className="block text-brand-muted leading-relaxed">
                  Balaraja, Kabupaten Tangerang<br />
                  Banten, Indonesia
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/[0.05] pt-8 text-xs font-medium text-brand-muted/60">
          <p>&copy; {new Date().getFullYear()} Graha Network. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-red transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}