export const DEMO_SERVICES = [
  { id: 's1', name: 'Corte Feminino', price: 90, durationMinutes: 60, categoryId: 'cabelo' },
  { id: 's2', name: 'Coloração Completa', price: 250, durationMinutes: 120, categoryId: 'cabelo' },
  { id: 's3', name: 'Escova Modeladora', price: 60, durationMinutes: 45, categoryId: 'cabelo' },
  { id: 's4', name: 'Manicure Tradicional', price: 40, durationMinutes: 45, categoryId: 'unhas' },
  { id: 's5', name: 'Pedicure', price: 45, durationMinutes: 45, categoryId: 'unhas' },
  { id: 's6', name: 'Maquiagem Festa', price: 180, durationMinutes: 90, categoryId: 'make' },
];

export const DEMO_PROFESSIONALS = [
  { id: 'p1', name: 'Sofia Lauren', role: 'Hair Stylist', serviceIds: ['s1', 's2', 's3'] },
  { id: 'p2', name: 'Mariana Costa', role: 'Nail Designer', serviceIds: ['s4', 's5'] },
  { id: 'p3', name: 'Julia Medeiros', role: 'Makeup Artist', serviceIds: ['s6'] },
];

export const DEMO_PACKAGES = [
  {
    id: 'pkg1',
    name: 'Dia de Noiva Essencial',
    description: 'Penteado exclusivo, maquiagem de longa duração e spa das mãos para o seu grande dia.',
    price: 850,
    services: ['Maquiagem Festa', 'Corte Feminino', 'Manicure Tradicional']
  },
  {
    id: 'pkg2',
    name: 'Manutenção Mensal',
    description: 'O pacote ideal para manter seus cabelos e unhas impecáveis durante o mês.',
    price: 180,
    services: ['Corte Feminino', 'Manicure Tradicional', 'Pedicure']
  },
  {
    id: 'pkg3',
    name: 'Primeira Visita',
    description: 'Uma experiência completa de diagnóstico, tratamento capilar e finalização.',
    price: 150,
    services: ['Escova Modeladora', 'Manicure Tradicional']
  }
];
