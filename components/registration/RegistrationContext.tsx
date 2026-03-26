'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface RegistrationContextType {
  isModalOpen: boolean;
  openModal: (category?: string, city?: string) => void;
  closeModal: () => void;
  selectedCategory: string;
  selectedCity: string;
}

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  const openModal = (category = '', city = '') => {
    setSelectedCategory(category);
    setSelectedCity(city);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <RegistrationContext.Provider value={{ isModalOpen, openModal, closeModal, selectedCategory, selectedCity }}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const context = useContext(RegistrationContext);
  if (context === undefined) {
    throw new Error('useRegistration must be used within a RegistrationProvider');
  }
  return context;
}
