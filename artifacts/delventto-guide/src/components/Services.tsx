import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { Phone, ShoppingCart, Plane, Building2 } from 'lucide-react';

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-foreground">{t.services.title}</h2>
          <p className="text-muted-foreground text-lg">{t.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Taxis */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-lg transition-all"
          >
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
              <Phone size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-1 text-foreground">{t.services.taxis.title}</h3>
            <p className="text-sm text-muted-foreground mb-6">{t.services.taxis.subtitle}</p>
            <div className="space-y-4">
              {t.services.taxis.items.map((taxi, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-secondary/50">
                  <span className="font-medium text-foreground">{taxi.name}</span>
                  <a href={`tel:${taxi.phone.replace(/\D/g,'')}`} className="text-primary font-bold hover:text-accent transition-colors">
                    {taxi.phone}
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Supermarkets */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-lg transition-all"
          >
            <div className="w-14 h-14 bg-accent/10 text-accent rounded-2xl flex items-center justify-center mb-6">
              <ShoppingCart size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-6 text-foreground">{t.services.supermarkets.title}</h3>
            <div className="space-y-6">
              {t.services.supermarkets.items.map((store, i) => (
                <div key={i} className="border-b border-border/50 pb-4 last:border-0 last:pb-0">
                  <h4 className="font-bold text-foreground mb-1">{store.name}</h4>
                  <p className="text-sm text-muted-foreground">{store.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Malls */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-lg transition-all md:col-span-2"
          >
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
              <Building2 size={28} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-6 text-foreground">{t.services.malls.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.services.malls.items.map((mall, i) => (
                <div key={i} className="border-b border-border/50 md:border-none pb-4 last:border-0 last:pb-0 md:pb-0">
                  <h4 className="font-bold text-foreground mb-1">{mall.name}</h4>
                  <p className="text-sm text-muted-foreground">{mall.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Airport Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-8 md:p-12 text-center shadow-xl shadow-primary/20 relative overflow-hidden"
        >
          <Plane size={120} className="absolute -right-10 -top-10 text-white/10 rotate-45" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-white">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
              <Plane size={24} />
            </div>
            <p className="text-xl md:text-2xl font-medium tracking-wide">
              {t.services.airport}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
