import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle, Send, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#061A14] text-white/70 py-16 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Link to="/" className="w-max">
            <img src="/aurum-logo.png" alt="Aurum Egypt" className="h-12 max-h-12 w-auto max-w-[240px] object-contain" />
          </Link>
          <p className="text-sm tracking-widest uppercase opacity-80 max-w-xs leading-relaxed">
            Privacy. Luxury. History.
          </p>
        </div>

        {/* Contact Links */}
        <div className="flex flex-col gap-6">
          <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-white">{t('footer.contactUs')}</h4>
          <div className="flex flex-col gap-4 text-sm tracking-wider">
            <a href="tel:+201036221017" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors w-max">
              <Phone size={16} /> +20 103 622 1017
            </a>
            <a href="https://wa.me/201036221017" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors w-max">
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a href="https://t.me/AurumEgypt" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors w-max">
              <Send size={16} /> Telegram
            </a>
            <a href="mailto:info@aurum-egypt.com" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors w-max">
              <Mail size={16} /> info@aurum-egypt.com
            </a>
            <a href="https://instagram.com/aurum.egypt" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors w-max">
              <Instagram size={16} /> Instagram
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-6">
          <h4 className="text-sm font-semibold tracking-[0.2em] uppercase text-white">{t('footer.explore')}</h4>
          <div className="flex flex-col gap-4 text-sm tracking-wider">
            <Link to="/#about" className="hover:text-[#D4AF37] transition-colors w-max">{t('nav.about')}</Link>
            <Link to="/signature-journeys" className="hover:text-[#D4AF37] transition-colors w-max">{t('nav.signatureJourneys')}</Link>
            <Link to="/privacy" className="hover:text-[#D4AF37] transition-colors w-max">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#D4AF37] transition-colors w-max">Terms of Service</Link>
            <Link to="/refund-policy" className="hover:text-[#D4AF37] transition-colors w-max">Refund & Returns</Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs tracking-widest uppercase opacity-60">
        <p>&copy; {new Date().getFullYear()} AURUM EGYPT. {t('footer.rights')}</p>
        <p className="mt-4 md:mt-0">{t('footer.partner')}</p>
      </div>
    </footer>
  );
}
