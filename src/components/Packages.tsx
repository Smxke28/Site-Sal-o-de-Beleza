import { DEMO_PACKAGES } from '../data';

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-white px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal text-brand-dark mb-4">Experiências Assinadas</h2>
          <p className="text-brand-muted font-light">Combos criados para revelar sua melhor versão.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DEMO_PACKAGES.map(pkg => (
            <div key={pkg.id} className="bg-brand-light p-10 border border-brand-rose/20 shadow-sm flex flex-col h-full rounded-sm hover:border-brand-rose transition-colors duration-300">
              <h3 className="font-display text-2xl font-medium text-brand-dark mb-3">{pkg.name}</h3>
              <p className="text-brand-muted font-light mb-8 flex-grow leading-relaxed">{pkg.description}</p>
              
              <div className="mb-8">
                <p className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-4">Serviços Inclusos</p>
                <ul className="space-y-3">
                  {pkg.services.map((service, i) => (
                    <li key={i} className="flex items-center text-brand-dark text-sm">
                      <span className="w-1.5 h-1.5 bg-brand-rose rounded-full mr-3"></span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-auto pt-6 border-t border-brand-rose/20">
                <p className="text-3xl font-display text-brand-dark">
                  R$ {pkg.price.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
