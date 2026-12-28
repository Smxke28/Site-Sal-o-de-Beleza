export function Transformations() {
  const cases = [
    {
      img: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Penteado Clássico',
    },
    {
      img: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Iluminado Sutil',
    },
    {
      img: 'https://images.unsplash.com/photo-1516975080661-422fc991c153?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Make Festa',
    },
    {
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Corte Moderno',
    },
    {
      img: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Maquiagem Social',
    },
    {
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800',
      title: 'Loiro Dourado',
    }
  ];

  return (
    <section id="transformations" className="py-24 bg-white px-4 border-t border-brand-rose/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal text-brand-dark mb-4">Portfólio</h2>
          <p className="text-brand-muted font-light">A arte de realçar o que há de melhor em você.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-sm aspect-[3/4] mb-4 bg-brand-light">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/10 transition-colors duration-500"></div>
              </div>
              <h3 className="font-display text-xl text-brand-dark text-center">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
