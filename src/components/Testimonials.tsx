import { Star } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      name: 'Camila Rodrigues',
      text: 'O melhor atendimento de Juiz de Fora. As meninas são super atenciosas e o resultado da minha maquiagem ficou incrível!',
    },
    {
      name: 'Juliana Fernandes',
      text: 'Ambiente maravilhoso, super elegante e profissionais qualificadas. Recomendo de olhos fechados.',
    },
    {
      name: 'Amanda Souza',
      text: 'Agendamento super fácil e rápido. Amei a experiência de visagismo e já virei cliente fiel.',
    }
  ];

  return (
    <section className="py-24 bg-brand-light px-4 border-t border-brand-rose/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-normal text-brand-dark mb-4">O que dizem nossas clientes</h2>
          <p className="text-brand-muted font-light">A sua satisfação é a nossa prioridade.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white p-10 flex flex-col items-center text-center border border-brand-rose/20 rounded-sm hover:border-brand-rose/50 transition-colors">
              <div className="flex gap-1 text-brand-gold mb-6">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-brand-dark italic mb-6 leading-relaxed font-serif">"{review.text}"</p>
              <span className="font-medium text-brand-muted text-xs tracking-widest uppercase">{review.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
