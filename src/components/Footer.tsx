import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 bg-brand-dark text-brand-muted">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-brand-gold" />
          <span className="font-display font-medium text-lg text-brand-light tracking-widest uppercase">Élégance</span>
        </div>
        <p className="text-sm text-brand-muted mb-8 text-center max-w-md font-light">
          Uma experiência dedicada ao seu bem-estar e beleza autêntica.
        </p>
        <p className="text-xs">
          © {new Date().getFullYear()} Élégance Salon. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
