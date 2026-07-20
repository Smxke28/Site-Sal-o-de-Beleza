import { useState } from 'react';
import { Gift, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store';

export function GiftCardSection() {
  const { addGiftCard } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    recipientName: '',
    senderName: '',
    message: '',
    value: 150
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.recipientName || !formData.senderName) return;

    addGiftCard(formData);
    setStep(3);
  };

  return (
    <section id="giftcard" className="py-24 bg-brand-dark px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center justify-center w-12 h-12 bg-brand-rose/10 text-brand-rose rounded-full mb-6">
            <Gift className="w-6 h-6" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-normal text-brand-light mb-6">Presenteie quem você ama.</h2>
          <p className="text-brand-light/80 font-light text-lg mb-8 leading-relaxed">
            Um cartão-presente digital é a forma perfeita de oferecer uma experiência inesquecível de cuidado e bem-estar.
          </p>
          <ul className="space-y-4 text-brand-light/70 font-light">
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold" /> Válido para qualquer serviço</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold" /> Recebimento imediato por e-mail</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-gold" /> Mensagem personalizada inclusa</li>
          </ul>
        </div>

        <div className="bg-brand-light p-8 shadow-xl relative rounded-sm">
          {step === 3 ? (
            <div className="text-center py-12 animate-in fade-in zoom-in duration-300">
              <Gift className="w-16 h-16 text-brand-gold mx-auto mb-4" />
              <h3 className="font-display text-2xl font-normal text-brand-dark mb-2">Cartão Gerado!</h3>
              <p className="text-brand-muted font-light mb-6">Na versão final, o usuário faria o pagamento e o cartão seria enviado por e-mail.</p>
              <button onClick={() => setStep(1)} className="w-full py-4 bg-brand-dark text-white font-medium hover:bg-brand-dark/90 transition-colors">
                Comprar Novo
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="font-display text-2xl font-normal text-brand-dark mb-4">Personalize o Cartão</h3>
              
              {step === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Para quem é?</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Nome da pessoa presenteada"
                      value={formData.recipientName}
                      onChange={e => setFormData({ ...formData, recipientName: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Seu nome</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Como você quer assinar?"
                      value={formData.senderName}
                      onChange={e => setFormData({ ...formData, senderName: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setStep(2)}
                    disabled={!formData.recipientName || !formData.senderName}
                    className="w-full py-4 bg-brand-dark text-brand-light font-medium disabled:opacity-50 mt-4 rounded-sm hover:bg-brand-dark/90 transition-colors"
                  >
                    Continuar
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Mensagem (Opcional)</label>
                    <textarea 
                      placeholder="Escreva algo especial..."
                      rows={3}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white resize-none rounded-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-3">Valor do Presente</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[100, 150, 300].map(val => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setFormData({ ...formData, value: val })}
                          className={`py-3 border text-sm font-medium transition-colors rounded-sm ${formData.value === val ? 'border-brand-rose bg-brand-rose/10 text-brand-dark' : 'border-brand-rose/20 text-brand-muted hover:border-brand-rose/50'}`}
                        >
                          R$ {val}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)}
                      className="flex-1 py-4 border border-brand-rose/30 text-brand-dark font-medium hover:bg-brand-rose/10 rounded-sm transition-colors"
                    >
                      Voltar
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-4 bg-brand-rose text-white font-medium hover:bg-brand-rose-dark rounded-sm transition-colors"
                    >
                      Concluir
                    </button>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
