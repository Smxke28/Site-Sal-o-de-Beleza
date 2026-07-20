import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ServiceMenu } from '../components/ServiceMenu';
import { Packages } from '../components/Packages';
import { Transformations } from '../components/Transformations';
import { GiftCardSection } from '../components/GiftCardSection';
import { Testimonials } from '../components/Testimonials';
import { Footer } from '../components/Footer';
import { SchedulingModal } from '../components/SchedulingModal';

export function Landing() {
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Hero onOpenSchedule={() => setIsScheduleOpen(true)} />
        <Transformations />
        <Testimonials />
        <Packages />
        <ServiceMenu />
        <GiftCardSection />
      </main>
      <Footer />
      
      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 p-4 bg-brand-light/90 backdrop-blur-md border-t border-brand-rose/20 z-30">
        <button 
          onClick={() => setIsScheduleOpen(true)}
          className="w-full py-4 bg-brand-rose text-white font-medium rounded-sm hover:bg-brand-rose-dark shadow-lg tracking-wide"
        >
          Agendar Meu Horário
        </button>
      </div>

      <SchedulingModal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />
    </div>
  );
}
