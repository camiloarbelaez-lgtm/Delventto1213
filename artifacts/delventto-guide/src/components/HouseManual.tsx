import { useLanguage } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import * as Icons from 'lucide-react';

export function HouseManual() {
  const { t } = useLanguage();
  const [openSection, setOpenSection] = useState<string | null>(t.manual.sections[0].id);

  return (
    <section id="manual" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-foreground">{t.manual.title}</h2>
          <p className="text-muted-foreground text-lg">{t.manual.subtitle}</p>
        </div>

        <div className="space-y-4">
          {t.manual.sections.map((section, index) => {
            const Icon = (Icons as any)[section.icon] || Icons.Info;
            const isOpen = openSection === section.id;

            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                key={section.id} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? 'border-primary/20 bg-white shadow-lg shadow-primary/5' 
                    : 'border-border bg-card hover:border-primary/30 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => setOpenSection(isOpen ? null : section.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl transition-colors ${
                      isOpen ? 'bg-primary text-primary-foreground' : 'bg-secondary text-primary'
                    }`}>
                      <Icon size={24} />
                    </div>
                    <span className="font-display font-bold text-xl text-foreground">
                      {section.title}
                    </span>
                  </div>
                  <Icons.ChevronDown 
                    className={`text-muted-foreground transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : ''}`} 
                  />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 pl-[72px]">
                        <ul className="space-y-3">
                          {section.content.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                              <div className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
