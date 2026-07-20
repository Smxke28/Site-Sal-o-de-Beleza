export interface Service {
  id: string;
  name: string;
  price: number;
  durationMinutes: number;
  categoryId: string;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  serviceIds: string[];
}

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  serviceId: string;
  professionalId: string;
  date: string;
  time: string;
  status: 'pending' | 'completed' | 'canceled';
  createdAt: string;
}

export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  services: string[];
}

export interface GiftCard {
  id: string;
  recipientName: string;
  senderName: string;
  message: string;
  value: number;
  createdAt: string;
}

export interface Customer {
  phone: string;
  name: string;
  visitsCount: number;
  lastVisit?: string;
}

export interface LoyaltySettings {
  targetVisits: number;
  prizeDescription: string;
}
