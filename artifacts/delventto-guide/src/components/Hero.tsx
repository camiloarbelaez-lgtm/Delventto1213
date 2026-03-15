import { useLanguage } from '@/contexts/LanguageContext';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  { src: '/images/balcony-view.jpg', label: 'Vista desde el balcón / Balcony View' },
  { src: '/images/room1.jpg', label: 'Habitación / Bedroom' },
  { src: '/images/room2.jpg', label: 'Habitación / Bedroom' },
  { src: '/images/room3.jpg', label: 'Habitación / Bedroom' },
  { src: '/images/room4.jpg', label: 'Sala / Living Area' },
  { src: '/images/bathroom.jpg', label: 'Baño / Bathroom' },
];

export function Hero() {
  const { t } = useLanguage();
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://delventto.app';
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % slides.length);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Photo slideshow background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync" custom={direction}>
          <motion.img
            key={current}
            custom={direction}
            src={slides[current].src}
            alt={slides[current].label}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/45 to-background/95"></div>
      </div>

      {/* Slideshow controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-all"
        aria-label="Previous"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full p-2 transition-all"
        aria-label="Next"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full pt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center lg:text-left flex-1"
          >
            <div className="inline-flex flex-wrap justify-center lg:justify-start items-center gap-2 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-accent/20 text-accent font-medium text-sm tracking-widest backdrop-blur-sm border border-accent/30">
                {t.hero.apt}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white/10 text-white font-medium text-sm tracking-widest backdrop-blur-sm border border-white/20">
                {t.hero.floor}
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display text-white mb-6 leading-tight drop-shadow-lg">
              {t.hero.building}
            </h1>
            <p className="text-xl sm:text-2xl text-white/90 font-light mb-4 drop-shadow-md">
              {t.hero.welcome}
            </p>
            <p className="text-white/70 text-sm tracking-widest uppercase mb-4">
              {t.hero.location}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-6">
              {(t.hero.highlights as string[]).map((h: string, i: number) => (
                <span key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs px-3 py-1 rounded-full">
                  {h}
                </span>
              ))}
            </div>
          </motion.div>

          {/* QR Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="w-full max-w-xs mx-auto lg:mx-0 lg:shrink-0"
          >
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl shadow-inner mb-4 w-full aspect-square flex items-center justify-center">
                <QRCodeSVG
                  value={currentUrl}
                  size={190}
                  fgColor="#000000"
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

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-10 text-background">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-12 md:h-24 fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.32,197.8,111.45,241.69,104.91,283.47,81.16,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
