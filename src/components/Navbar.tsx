import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 bg-brand-light/90 backdrop-blur-md z-40 border-b border-brand-rose/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-brand-gold" />
          <span className="font-display font-medium text-2xl text-brand-dark tracking-widest uppercase">Élégance</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center">
          <a href="#packages" className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors">Pacotes</a>
          <a href="#transformations" className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors">Portfólio</a>
          <a href="#services" className="text-sm font-medium text-brand-muted hover:text-brand-dark transition-colors">Serviços</a>
          <a href="#giftcard" className="text-sm font-medium text-brand-rose-dark hover:text-brand-dark transition-colors">Presentear</a>
          <Link to="/admin" className="text-sm font-bold text-brand-dark hover:text-brand-gold ml-4 pl-4 border-l border-brand-rose/30 transition-colors">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
