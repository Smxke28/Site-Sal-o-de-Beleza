import { useState } from 'react';
import { Appointment, Customer, LoyaltySettings, GiftCard } from './types';

const STORAGE_KEYS = {
  APPOINTMENTS: '@imperium:appointments',
  CUSTOMERS: '@imperium:customers',
  SETTINGS: '@imperium:settings',
  GIFTCARDS: '@imperium:giftcards',
};

const defaultSettings: LoyaltySettings = {
  targetVisits: 10,
  prizeDescription: '1 Hidratação Especial',
};

const getAppointments = (): Appointment[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
  } catch {
    return [];
  }
};

const setAppointments = (data: Appointment[]) => {
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(data));
};

const getCustomers = (): Customer[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOMERS) || '[]');
  } catch {
    return [];
  }
};

const setCustomers = (data: Customer[]) => {
  localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(data));
};

const getSettings = (): LoyaltySettings => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : defaultSettings;
  } catch {
    return defaultSettings;
  }
};

const setSettings = (data: LoyaltySettings) => {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data));
};

const getGiftCards = (): GiftCard[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.GIFTCARDS) || '[]');
  } catch {
    return [];
  }
};

const setGiftCards = (data: GiftCard[]) => {
  localStorage.setItem(STORAGE_KEYS.GIFTCARDS, JSON.stringify(data));
};

export function useStore() {
  const [appointments, setAppointmentsState] = useState<Appointment[]>(getAppointments());
  const [customers, setCustomersState] = useState<Customer[]>(getCustomers());
  const [settings, setSettingsState] = useState<LoyaltySettings>(getSettings());
  const [giftCards, setGiftCardsState] = useState<GiftCard[]>(getGiftCards());

  const addAppointment = (appt: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => {
    const newAppt: Appointment = {
      ...appt,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    const updated = [...appointments, newAppt];
    setAppointmentsState(updated);
    setAppointments(updated);
    
    let currentCustomers = getCustomers();
    if (!currentCustomers.find(c => c.phone === appt.phone)) {
      currentCustomers.push({ phone: appt.phone, name: appt.customerName, visitsCount: 0 });
      setCustomersState(currentCustomers);
      setCustomers(currentCustomers);
    }
  };

  const updateAppointmentStatus = (id: string, status: 'completed' | 'canceled') => {
    const apptIndex = appointments.findIndex(a => a.id === id);
    if (apptIndex === -1) return;
    
    const appt = appointments[apptIndex];
    if (appt.status === 'completed' && status === 'completed') return;

    const updatedAppointments = [...appointments];
    updatedAppointments[apptIndex] = { ...appt, status };
    
    setAppointmentsState(updatedAppointments);
    setAppointments(updatedAppointments);

    if (status === 'completed') {
      let currentCustomers = getCustomers();
      currentCustomers = currentCustomers.map(c => 
        c.phone === appt.phone 
          ? { ...c, visitsCount: c.visitsCount + 1, lastVisit: new Date().toISOString() } 
          : c
      );
      setCustomersState(currentCustomers);
      setCustomers(currentCustomers);
    }
  };

  const updateSettings = (newSettings: LoyaltySettings) => {
    setSettingsState(newSettings);
    setSettings(newSettings);
  };

  const addGiftCard = (gc: Omit<GiftCard, 'id' | 'createdAt'>) => {
    const newGc: GiftCard = {
      ...gc,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...giftCards, newGc];
    setGiftCardsState(updated);
    setGiftCards(updated);
  };

  return {
    appointments,
    customers,
    settings,
    giftCards,
    addAppointment,
    updateAppointmentStatus,
    updateSettings,
    addGiftCard
  };
}
