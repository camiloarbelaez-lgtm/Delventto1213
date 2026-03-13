import { useLanguage } from '@/contexts/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-foreground text-white py-12 border-t-4 border-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-2xl font-bold tracking-widest text-white mb-2">DELVENTTO</h2>
        <p className="text-white/60 text-sm mb-8">{t.hero.location}</p>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="#manual" className="text-white/80 hover:text-accent transition-colors">{t.nav.manual}</a>
          <a href="#guide" className="text-white/80 hover:text-accent transition-colors">{t.nav.guide}</a>
          <a href="#services" className="text-white/80 hover:text-accent transition-colors">{t.nav.services}</a>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Apartamento 1213, Torre 1. Santa Marta, Colombia.</p>
        </div>
      </div>
    </footer>
  );
}
