import { useState } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { DEMO_SERVICES, DEMO_PROFESSIONALS } from '../data';
import { useStore } from '../store';

interface SchedulingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SchedulingModal({ isOpen, onClose }: SchedulingModalProps) {
  const { addAppointment } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceId: '',
    professionalId: '',
    date: '',
    time: '',
    customerName: '',
    phone: ''
  });
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.customerName || !formData.phone) {
      setError('Preencha nome e telefone.');
      return;
    }

    addAppointment({
      customerName: formData.customerName,
      phone: formData.phone,
      serviceId: formData.serviceId,
      professionalId: formData.professionalId,
      date: formData.date,
      time: formData.time,
    });
    
    setStep(4);
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && !formData.serviceId) return setError('Selecione um serviço');
    if (step === 2 && !formData.professionalId) return setError('Selecione um profissional');
    if (step === 3 && (!formData.date || !formData.time)) return setError('Selecione data e horário');
    setStep(s => s + 1);
  };

  const availablePros = DEMO_PROFESSIONALS.filter(p => p.serviceIds.includes(formData.serviceId));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/40 backdrop-blur-sm">
      <div className="bg-brand-light w-full max-w-md shadow-2xl relative overflow-hidden rounded-sm">
        {step !== 4 && (
          <button onClick={onClose} className="absolute top-4 right-4 text-brand-muted hover:text-brand-dark transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
        
        <div className="p-6 md:p-8">
          {step === 4 ? (
            <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
              <CheckCircle2 className="w-16 h-16 text-brand-gold mx-auto mb-4" />
              <h3 className="font-display text-2xl font-normal text-brand-dark mb-2">Agendado com Sucesso!</h3>
              <p className="text-brand-muted mb-6 font-light">Seu horário foi confirmado.</p>
              <button onClick={() => { onClose(); setStep(1); }} className="w-full py-4 bg-brand-dark text-brand-light font-medium rounded-sm hover:bg-brand-dark/90 transition-colors">
                Fechar
              </button>
            </div>
          ) : (
            <>
              <h3 className="font-display text-2xl font-normal text-brand-dark mb-6">
                {step === 1 && 'Escolha o Serviço'}
                {step === 2 && 'Escolha o Profissional'}
                {step === 3 && 'Data e Horário'}
              </h3>

              {error && (
                <div className="mb-4 p-3 bg-brand-rose/10 text-brand-dark text-sm flex items-center gap-2 border border-brand-rose/30 rounded-sm">
                  <AlertCircle className="w-4 h-4 text-brand-rose-dark" /> {error}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                  {DEMO_SERVICES.map(s => (
                    <label key={s.id} className={`block p-4 border cursor-pointer transition-colors rounded-sm ${formData.serviceId === s.id ? 'border-brand-rose bg-brand-rose/5' : 'border-brand-rose/20 hover:border-brand-rose/50 bg-white'}`}>
                      <input 
                        type="radio" 
                        name="service" 
                        value={s.id} 
                        className="sr-only"
                        checked={formData.serviceId === s.id}
                        onChange={(e) => setFormData({ ...formData, serviceId: e.target.value, professionalId: '' })}
                      />
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-brand-dark">{s.name}</span>
                        <span className="text-brand-muted text-sm">R$ {s.price}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  {availablePros.length === 0 ? (
                    <p className="text-brand-muted font-light">Nenhum profissional disponível para este serviço.</p>
                  ) : (
                    availablePros.map(p => (
                      <label key={p.id} className={`block p-4 border cursor-pointer transition-colors rounded-sm ${formData.professionalId === p.id ? 'border-brand-rose bg-brand-rose/5' : 'border-brand-rose/20 hover:border-brand-rose/50 bg-white'}`}>
                        <input 
                          type="radio" 
                          name="professional" 
                          value={p.id} 
                          className="sr-only"
                          checked={formData.professionalId === p.id}
                          onChange={(e) => setFormData({ ...formData, professionalId: e.target.value })}
                        />
                        <div className="flex flex-col">
                          <span className="font-medium text-brand-dark">{p.name}</span>
                          <span className="text-brand-muted text-sm font-light">{p.role}</span>
                        </div>
                      </label>
                    ))
                  )}
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Data</label>
                    <input 
                      type="date" 
                      required
                      value={formData.date}
                      onChange={e => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Horário</label>
                    <input 
                      type="time" 
                      required
                      value={formData.time}
                      onChange={e => setFormData({ ...formData, time: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                  <hr className="border-brand-rose/20 my-4" />
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">Seu Nome</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Maria Silva"
                      value={formData.customerName}
                      onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-dark mb-1">WhatsApp</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="(32) 99999-9999"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border-brand-rose/30 p-3 focus:ring-brand-rose focus:border-brand-rose outline-none border bg-white rounded-sm font-light"
                    />
                  </div>
                </form>
              )}

              <div className="mt-8 flex gap-3">
                {step > 1 && (
                  <button 
                    type="button" 
                    onClick={() => setStep(s => s - 1)}
                    className="flex-1 py-4 border border-brand-rose/30 text-brand-dark font-medium hover:bg-brand-rose/10 rounded-sm transition-colors"
                  >
                    Voltar
                  </button>
                )}
                {step < 3 ? (
                  <button 
                    type="button" 
                    onClick={handleNext}
                    className="flex-1 py-4 bg-brand-dark text-brand-light font-medium hover:bg-brand-dark/90 rounded-sm transition-colors"
                  >
                    Próximo
                  </button>
                ) : (
                  <button 
                    type="button" 
                    onClick={handleSubmit}
                    className="flex-1 py-4 bg-brand-rose text-white font-medium hover:bg-brand-rose-dark rounded-sm transition-colors"
                  >
                    Confirmar
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
