import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={BUSINESS_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zakia Rukia Salon on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#18120E] border border-[#DFC39D]/75 text-[#DFC39D] flex items-center justify-center shadow-2xl hover:bg-[#DFC39D] hover:text-[#16100C] hover:scale-105 transition-all duration-300"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
};
