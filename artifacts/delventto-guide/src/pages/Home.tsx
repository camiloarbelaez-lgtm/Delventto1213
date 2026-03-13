import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { HouseManual } from '@/components/HouseManual';
import { TouristGuide } from '@/components/TouristGuide';
import { Services } from '@/components/Services';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-accent/30 selection:text-foreground">
      <Navigation />
      <main>
        <Hero />
        <HouseManual />
        <TouristGuide />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
