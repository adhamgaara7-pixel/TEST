import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Star, Globe2, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import AITripBuilder from '../components/AITripBuilder';

export default function Home() {
  const location = useLocation();
  const { t } = useTranslation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      contactInfo: formData.get('contact'),
      message: formData.get('request'),
      type: 'general_contact',
      created_at: new Date().toISOString()
    };

    try {
      await addDoc(collection(db, 'contacts'), data);
      setSubmitSuccess(true);
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(t('contact.errorMsg') || 'There was a problem submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#0A251C] text-[#f5f2ed]"
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=2070&auto=format&fit=crop"
            alt="Pyramids of Giza at sunset"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-transparent to-[#0A251C]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center mt-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif tracking-wide mb-6 leading-[1.1] text-[#D4AF37] uppercase"
          >
            {t('home.title1')} <br /> {t('home.title2')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/80 text-lg md:text-xl font-light tracking-wide mb-12"
          >
            {t('home.subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <a
              href="#about"
              className="inline-flex items-center gap-2 text-white uppercase tracking-widest text-sm font-medium hover:text-[#D4AF37] transition-colors duration-300 group pb-2 border-b border-[#D4AF37]/50 hover:border-[#D4AF37]"
            >
              {t('home.meetHost')}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
          <span className="uppercase tracking-[0.2em] text-[10px] text-[#D4AF37]">{t('home.scroll')}</span>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 px-6 bg-[#0A251C]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] rounded-t-full overflow-hidden border border-[#D4AF37]/30 shadow-[0_0_40px_rgba(212,175,55,0.1)]"
            >
              <img
                src="/mariia.jpg"
                alt="Mariia and Adham"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A251C]/80 via-transparent to-transparent"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-8"
            >
              <div className="flex flex-col gap-4">
                <h2 className="text-sm uppercase tracking-[0.3em] text-[#D4AF37]">{t('about.role')}</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-light leading-tight">
                  {t('about.title1')} <span className="italic text-[#E8C86B]">{t('about.title2')}</span>
                </h3>
              </div>
              
              <div className="flex flex-col gap-6 text-white/70 font-light leading-relaxed text-lg">
                <p className="text-2xl font-serif text-white mb-2">{t('about.greeting')}</p>
                <p>{t('about.p1')}</p>
                <p>{t('about.p2')}</p>
                <p>{t('about.p3')}</p>
                <p>{t('about.p4')}</p>
                <p className="font-medium text-white/90">{t('about.p5')}</p>
                <p className="italic text-[#D4AF37]">{t('about.p6')}</p>
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="font-serif text-2xl tracking-wide text-white/90">{t('about.signoff')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 px-6 bg-[#061A14]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-light">{t('home.whyUsSubtitle')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Star size={32} className="text-[#D4AF37]" />,
                title: t('home.whyUs1Title'),
                desc: t('home.whyUs1Desc')
              },
              {
                icon: <ShieldCheck size={32} className="text-[#D4AF37]" />,
                title: t('home.whyUs2Title'),
                desc: t('home.whyUs2Desc')
              },
              {
                icon: <Globe2 size={32} className="text-[#D4AF37]" />,
                title: t('home.whyUs3Title'),
                desc: t('home.whyUs3Desc')
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex flex-col items-center text-center gap-6 p-8 border border-white/5 bg-[#0A251C]/50 rounded-2xl hover:border-[#D4AF37]/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-serif tracking-wide">{feature.title}</h4>
                <p className="text-white/60 font-light leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Trip Builder Section */}
      <section className="py-20 md:py-32 px-6 bg-[#0A251C]">
        <div className="container mx-auto max-w-5xl">
          <AITripBuilder />
        </div>
      </section>

      {/* Destinations Section */}
      <section className="py-20 md:py-32 px-6 bg-[#061A14]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm uppercase tracking-[0.3em] text-[#D4AF37] mb-4">{t('home.destTitle')}</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-light leading-tight mb-6">
                {t('home.destSubtitle1')} <br />
                <span className="italic text-white/60">{t('home.destSubtitle2')}</span>
              </h3>
              <p className="text-white/70 font-light text-lg">
                {t('home.destDesc')}
              </p>
            </div>
            <Link
              to="/signature-journeys"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#D4AF37] hover:text-white transition-colors pb-2 border-b border-[#D4AF37]/30 hover:border-white"
            >
              {t('home.viewSamples')} <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {([
              {
                title: t('home.dest1Title'),
                subtitle: t('home.dest1Sub'),
                img: "/luxor-trip.jpg"
              },
              {
                title: t('home.dest2Title'),
                subtitle: t('home.dest2Sub'),
                img: "/jubal-dahabiya.jpg"
              },
              {
                title: t('home.dest3Title'),
                subtitle: t('home.dest3Sub'),
                img: "/private-yacht.jpg"
              }
            ] as {title: string, subtitle: string, img: string, video?: string}[]).map((dest, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer"
              >
                {dest.video ? (
                  <video
                    src={dest.video}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <img
                    src={dest.img}
                    alt={dest.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061A14]/90 via-[#061A14]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-3xl font-serif mb-2">{dest.title}</h4>
                  <p className="text-white/70 text-sm font-light tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {dest.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-6 bg-[#061A14] border-t border-[#D4AF37]/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#D4AF37] mb-4">{t('contact.overline')}</h2>
          <h3 className="text-4xl md:text-6xl font-serif font-light mb-8">{t('contact.title')}</h3>
          <p className="text-white/70 font-light text-lg mb-12 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
          
          <form 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left" 
            onSubmit={handleContactSubmit}
          >
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50 pl-4">{t('contact.nameLabel')}</label>
              <input 
                type="text" 
                name="name"
                required
                placeholder={t('contact.namePlaceholder')} 
                className="bg-[#0A251C]/50 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-widest text-white/50 pl-4">{t('contact.phoneLabel')}</label>
              <input 
                type="tel" 
                name="contact"
                required
                placeholder={t('contact.phonePlaceholder')} 
                className="bg-[#0A251C]/50 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-xs uppercase tracking-widest text-white/50 pl-4">{t('contact.requestLabel')}</label>
              <textarea 
                rows={4}
                name="request"
                required
                placeholder={t('contact.requestPlaceholder')} 
                className="bg-[#0A251C]/50 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
              ></textarea>
            </div>
            <div className="md:col-span-2 flex flex-col items-center mt-6">
              {submitSuccess ? (
                <div className="bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50 rounded-lg px-6 py-4 mb-4 text-center">
                  {t('contact.successMsg')}
                </div>
              ) : null}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="bg-[#D4AF37] text-black px-12 py-4 rounded-full uppercase tracking-widest text-sm font-semibold hover:bg-[#E8C86B] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t('contact.submittingBtn') : t('contact.submitBtn')}
              </button>
            </div>
          </form>
        </div>
      </section>
    </motion.div>
  );
}
