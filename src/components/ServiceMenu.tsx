import { DEMO_SERVICES } from '../data';

export function ServiceMenu() {
  const categories = Array.from(new Set(DEMO_SERVICES.map(s => s.categoryId)));
  
  return (
    <section id="services" className="py-24 bg-brand-light px-4 border-t border-brand-rose/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal text-brand-dark mb-4">Menu de Serviços</h2>
          <p className="text-brand-muted font-light">Técnicas exclusivas e produtos de alta performance.</p>
        </div>
        
        <div className="space-y-16">
          {categories.map(cat => (
            <div key={cat}>
              <h3 className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-6 border-b border-brand-rose/30 pb-2">
                {cat === 'make' ? 'Maquiagem' : cat}
              </h3>
              <div className="space-y-6">
                {DEMO_SERVICES.filter(s => s.categoryId === cat).map(service => (
                  <div key={service.id} className="flex justify-between items-baseline group">
                    <div className="flex-1 border-b border-dotted border-brand-muted/40 mr-4 pb-1 relative">
                       <span className="bg-brand-light pr-3 text-brand-dark font-medium absolute -bottom-1 left-0">
                         {service.name}
                       </span>
                    </div>
                    <span className="text-brand-dark font-display text-lg">R$ {service.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
