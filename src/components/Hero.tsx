export function Hero({ onOpenSchedule }: { onOpenSchedule: () => void }) {
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-24 px-4 overflow-hidden bg-brand-light">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1 text-center md:text-left z-10">
          <span className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-4 block">Experiência Premium</span>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-normal text-brand-dark mb-6 leading-tight">
            Revele a sua beleza autêntica.
          </h1>
          <p className="text-lg md:text-xl font-light text-brand-muted mb-10 max-w-lg mx-auto md:mx-0">
            Um espaço dedicado ao seu bem-estar, com profissionais experientes e atendimento exclusivo em maquiagem e visagismo.
          </p>
          <button 
            onClick={onOpenSchedule}
            className="inline-flex items-center justify-center px-10 py-4 bg-brand-rose text-white font-medium hover:bg-brand-rose-dark transition-colors shadow-lg shadow-brand-rose/20 rounded-sm tracking-wide"
          >
            Agendar Meu Horário
          </button>
        </div>
        <div className="flex-1 w-full relative">
          <div className="absolute inset-0 bg-brand-rose/20 transform translate-x-4 translate-y-4 -z-10 rounded-sm"></div>
          <img 
            src="https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&q=80&w=1200&h=800" 
            alt="Resultado final de maquiagem e cabelo" 
            className="w-full h-auto object-cover aspect-[4/3] md:aspect-[3/4] lg:h-[600px] shadow-sm rounded-sm"
          />
        </div>
      </div>
    </section>
  );
}
