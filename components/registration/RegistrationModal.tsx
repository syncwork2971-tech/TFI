'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';
import InlineRegForm from './InlineRegForm';
import { useRegistration } from './RegistrationContext';

export default function RegistrationModal() {
  const { isModalOpen, closeModal, openModal, selectedCategory, selectedCity } = useRegistration();

  useEffect(() => {
    // Initial popup trigger
    const popped = localStorage.getItem('hasDirectPopped');
    if (!popped) {
      const timer = setTimeout(() => {
        openModal();
        localStorage.setItem('hasDirectPopped', 'true');
      }, 1500); // 1.5s delay for smooth entrance
      return () => clearTimeout(timer);
    }
  }, [openModal]);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
      <div 
        className="absolute inset-0" 
        onClick={closeModal}
      />
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded shadow-2xl bg-surface border border-gold/20 scrollbar-hide">
        <button 
          onClick={closeModal}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-gold hover:text-black rounded-full flex items-center justify-center transition-colors border border-white/10 text-white"
        >
          <X size={20} />
        </button>
        
        <InlineRegForm defaultCategorySlug={selectedCategory} defaultCitySlug={selectedCity} />
      </div>
    </div>
  );
}
