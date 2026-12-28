import { Sparkles } from 'lucide-react';

import { ENDERECO, HORARIO, INSTAGRAM } from '../config';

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
        <p className="text-sm mb-2 text-center">{ENDERECO}. {HORARIO}.</p>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="text-sm text-brand-light mb-6">Instagram</a>
        <p className="text-xs">
          © {new Date().getFullYear()} Élégance Salon. Site de demonstração, empresa fictícia.
        </p>
      </div>
    </footer>
  );
}
