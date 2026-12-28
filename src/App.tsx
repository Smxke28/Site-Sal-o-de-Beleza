import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Transformations } from './components/Transformations';
import { Packages } from './components/Packages';
import { ServiceMenu } from './components/ServiceMenu';
import { Footer } from './components/Footer';
import { WHATSAPP } from './config';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        <Hero />
        <Transformations />
        <Packages />
        <ServiceMenu />
      </main>
      <Footer />
      <a href={WHATSAPP} target="_blank" rel="noreferrer" className="fixed bottom-4 right-4 z-30 px-6 py-4 bg-brand-rose text-white font-medium rounded-sm shadow-lg">WhatsApp</a>
    </div>
  );
}
