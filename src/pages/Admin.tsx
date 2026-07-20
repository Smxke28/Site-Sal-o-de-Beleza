import { useStore } from '../store';
import { DEMO_SERVICES, DEMO_PROFESSIONALS } from '../data';
import { Check, X, Users, CalendarDays, Award, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Admin() {
  const { appointments, customers, settings, giftCards, updateAppointmentStatus, updateSettings } = useStore();

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.date === today);
  
  return (
    <div className="min-h-screen bg-brand-light">
      <header className="bg-brand-dark text-brand-light px-6 py-4 flex justify-between items-center">
        <h1 className="font-display text-xl font-normal tracking-widest uppercase">Painel Admin</h1>
        <Link to="/" className="text-sm font-medium text-brand-muted hover:text-brand-light transition-colors">Ver Site</Link>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Agenda do Dia */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-2 mb-6">
            <CalendarDays className="w-5 h-5 text-brand-rose" />
            <h2 className="text-xl font-display text-brand-dark">Agenda de Hoje</h2>
          </div>
          
          <div className="bg-white border border-brand-rose/20 rounded-sm shadow-sm divide-y divide-brand-rose/10">
            {todaysAppointments.length === 0 ? (
              <p className="p-6 text-brand-muted text-center font-light">Nenhum agendamento para hoje.</p>
            ) : (
              todaysAppointments.map(appt => {
                const service = DEMO_SERVICES.find(s => s.id === appt.serviceId);
                const prof = DEMO_PROFESSIONALS.find(p => p.id === appt.professionalId);
                
                return (
                  <div key={appt.id} className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-mono text-sm font-medium text-brand-muted">{appt.time}</span>
                        <h3 className="font-medium text-brand-dark">{appt.customerName}</h3>
                        {appt.status === 'completed' && <span className="text-xs font-medium px-2 py-1 bg-green-50 text-green-700 rounded-full border border-green-200">Concluído</span>}
                        {appt.status === 'canceled' && <span className="text-xs font-medium px-2 py-1 bg-red-50 text-red-700 rounded-full border border-red-200">Cancelado</span>}
                        {appt.status === 'pending' && <span className="text-xs font-medium px-2 py-1 bg-brand-gold-light text-brand-dark rounded-full border border-brand-gold/30">Pendente</span>}
                      </div>
                      <p className="text-sm text-brand-muted font-light">{service?.name} com {prof?.name}</p>
                      <p className="text-sm text-brand-muted font-light">{appt.phone}</p>
                    </div>
                    
                    {appt.status === 'pending' && (
                      <div className="flex gap-2 shrink-0">
                        <button 
                          onClick={() => updateAppointmentStatus(appt.id, 'completed')}
                          className="p-2 bg-brand-light text-green-600 hover:bg-green-50 rounded-sm border border-transparent hover:border-green-200 transition-colors"
                          title="Marcar como concluído"
                        >
                          <Check className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => updateAppointmentStatus(appt.id, 'canceled')}
                          className="p-2 bg-brand-light text-red-600 hover:bg-red-50 rounded-sm border border-transparent hover:border-red-200 transition-colors"
                          title="Cancelar"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Programa de Fidelidade */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-brand-gold" />
            <h2 className="text-xl font-display text-brand-dark">Fidelidade</h2>
          </div>

          <div className="bg-white border border-brand-rose/20 rounded-sm shadow-sm p-6 mb-6">
            <h3 className="font-medium text-brand-dark mb-4">Configuração do Prêmio</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">Prêmio Oferecido</label>
                <input 
                  type="text" 
                  value={settings.prizeDescription}
                  onChange={e => updateSettings({ ...settings, prizeDescription: e.target.value })}
                  className="w-full border-brand-rose/30 p-2 text-sm focus:ring-brand-rose focus:border-brand-rose outline-none border rounded-sm font-light"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted mb-1">Visitas Necessárias</label>
                <input 
                  type="number" 
                  min="1"
                  value={settings.targetVisits}
                  onChange={e => updateSettings({ ...settings, targetVisits: parseInt(e.target.value) || 1 })}
                  className="w-full border-brand-rose/30 p-2 text-sm focus:ring-brand-rose focus:border-brand-rose outline-none border rounded-sm font-light"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-brand-rose/20 rounded-sm shadow-sm">
            <div className="p-4 border-b border-brand-rose/10 flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-muted" />
              <h3 className="font-medium text-brand-dark">Clientes Ativos</h3>
            </div>
            <div className="divide-y divide-brand-rose/10 max-h-[400px] overflow-y-auto">
              {customers.length === 0 ? (
                <p className="p-4 text-brand-muted text-sm text-center font-light">Nenhum cliente registrado.</p>
              ) : (
                customers.sort((a, b) => b.visitsCount - a.visitsCount).map(c => {
                  const hasPrize = c.visitsCount >= settings.targetVisits;
                  return (
                    <div key={c.phone} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-brand-dark text-sm">{c.name}</p>
                        <p className="text-xs text-brand-muted font-light">{c.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full border ${hasPrize ? 'bg-brand-gold-light border-brand-gold/30 text-brand-dark' : 'bg-brand-light border-brand-rose/20 text-brand-muted'}`}>
                          {c.visitsCount} / {settings.targetVisits} visitas
                        </span>
                        {hasPrize && <p className="text-[10px] text-brand-gold mt-1 font-medium tracking-wide uppercase">Prêmio Disponível!</p>}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-6 bg-white border border-brand-rose/20 rounded-sm shadow-sm">
            <div className="p-4 border-b border-brand-rose/10 flex items-center gap-2">
              <Gift className="w-4 h-4 text-brand-muted" />
              <h3 className="font-medium text-brand-dark">Cartões Presente Emitidos</h3>
            </div>
            <div className="divide-y divide-brand-rose/10 max-h-[400px] overflow-y-auto">
              {giftCards.length === 0 ? (
                <p className="p-4 text-brand-muted text-sm text-center font-light">Nenhum cartão emitido.</p>
              ) : (
                giftCards.map(gc => (
                  <div key={gc.id} className="p-4 flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-brand-dark text-sm">Para: {gc.recipientName}</p>
                      <span className="text-xs font-medium px-2 py-1 bg-brand-rose/10 text-brand-rose-dark rounded-full border border-brand-rose/20">
                        R$ {gc.value.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-brand-muted font-light">De: {gc.senderName}</p>
                    <p className="text-xs text-brand-muted/70 italic font-serif">"{gc.message}"</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
