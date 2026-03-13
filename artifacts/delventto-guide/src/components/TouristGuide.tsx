import { useLanguage } from '@/contexts/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

export function TouristGuide() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: language === 'es' ? 'Todos' : 'All' },
    { id: 'beaches', label: t.guide.categories.beaches },
    { id: 'restaurants', label: t.guide.categories.restaurants },
    { id: 'attractions', label: t.guide.categories.attractions },
    { id: 'cafes', label: t.guide.categories.cafes },
  ];

  const filteredPlaces = activeFilter === 'all' 
    ? t.guide.places 
    : t.guide.places.filter(place => place.type === activeFilter);

  return (
    <section id="guide" className="py-24 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 text-foreground">{t.guide.title}</h2>
          <p className="text-muted-foreground text-lg">{t.guide.subtitle}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105'
                  : 'bg-white text-muted-foreground hover:bg-white hover:text-foreground border border-border shadow-sm'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlaces.map((place, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={`${place.name}-${index}`}
              className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border/50 hover:shadow-xl hover:border-primary/20 group flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={place.image} 
                  alt={place.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className="bg-accent/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {t.guide.categories[place.type as keyof typeof t.guide.categories]}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-xl font-bold font-display leading-tight text-foreground">{place.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                  {place.desc}
                </p>
                <div className="flex items-center text-primary text-sm font-medium pt-4 border-t border-border mt-auto">
                  <Navigation size={16} className="mr-2" />
                  {place.distance}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
