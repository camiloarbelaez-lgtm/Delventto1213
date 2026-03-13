import { useLanguage } from '@/contexts/LanguageContext';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';

export function Hero() {
  const { t } = useLanguage();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://delventto.app';

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Unsplash luxury beach resort aerial view */}
        <img 
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop" 
          alt="Ocean view" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-background/95 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full pt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left flex-1"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent font-medium text-sm tracking-widest mb-6 backdrop-blur-sm border border-accent/30">
              {t.hero.apt}
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display text-white mb-6 leading-tight drop-shadow-lg">
              {t.hero.building}
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 font-light mb-4 drop-shadow-md">
              {t.hero.welcome}
            </p>
            <p className="text-white/70 text-sm tracking-widest uppercase mb-8">
              {t.hero.location}
            </p>
          </motion.div>

          {/* QR Code Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-xs mx-auto"
          >
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl shadow-inner mb-6 w-full aspect-square flex items-center justify-center">
                <QRCodeSVG 
                  value={currentUrl} 
                  size={200}
                  fgColor="#0077b6" 
                  bgColor="#ffffff"
                  level="H"
                  className="w-full h-full"
                />
              </div>
              <p className="text-white text-center font-medium opacity-90 text-sm">
                {t.hero.qrLabel}
              </p>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Decorative Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 text-background">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-12 md:h-24 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.32,197.8,111.45,241.69,104.91,283.47,81.16,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
