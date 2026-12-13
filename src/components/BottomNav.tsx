import React from 'react';
import { CarTaxiFront, PlaneTakeoff, Compass, Banknote, Headphones, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, TabId } from '../data/foxTravelData';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const MOBILE_TABS: { id: TabId; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'book-ride', label: 'Book', Icon: CarTaxiFront },
  { id: 'airport-transfers', label: 'Airport', Icon: PlaneTakeoff },
  { id: 'tours-safari', label: 'Tours', Icon: Compass },
  { id: 'rate-card', label: 'Fares', Icon: Banknote },
  { id: 'contact-fleet', label: 'Contact', Icon: Headphones },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <>
      {/* Floating WhatsApp Quick Action */}
      <a
        href={buildWhatsAppUrl('Hi Fox Travel Taxis, I would like to book a ride')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-[70px] md:bottom-6 right-3.5 md:right-6 z-40 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-[0_8px_18px_-4px_rgba(37,211,102,0.5)] hover:brightness-105 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#131b2e]"
      >
        <MessageCircle className="w-6 h-6 md:w-7 md:h-7 fill-current" />
      </a>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#fcf8fa]/95 backdrop-blur-xl border-t border-[#e4e2e4] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-14 px-1">
          {MOBILE_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] py-1 transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c] rounded-lg ${
                  isActive
                    ? 'text-[#904d00] font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-0.5 bg-[#fe932c] rounded-full"
                  />
                )}
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#904d00]' : ''}`} />
                <span className="text-[10px] leading-tight whitespace-nowrap tracking-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
