import React from 'react';
import { PhoneCall, MessageCircle } from 'lucide-react';
import { FoxBrandMark } from './BrandMark';
import { DISPATCH_PHONE_E164, TabId } from '../data/foxTravelData';

interface HeaderNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenBooking: (presetRoute?: string) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'book-ride', label: 'Book' },
  { id: 'airport-transfers', label: 'Airport' },
  { id: 'tours-safari', label: 'Tours' },
  { id: 'rate-card', label: 'Fares' },
  { id: 'contact-fleet', label: 'Contact' },
];

export function HeaderNav({ activeTab, onSelectTab, onOpenBooking }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#fcf8fa]/95 backdrop-blur-md border-b border-[#e4e2e4] pt-safe">
      <div className="max-w-6xl mx-auto h-[52px] md:h-16 px-3.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Single-element Brand Zone */}
        <button
          type="button"
          onClick={() => onSelectTab('book-ride')}
          className="flex items-center gap-2 sm:gap-2.5 text-left whitespace-nowrap shrink-0 min-h-[44px] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c]"
        >
          <FoxBrandMark className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
          <span className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0">
            Fox Travel Taxis
          </span>
        </button>

        {/* Zone 2: Clean 5 single-line navigation links (Desktop & Tablet) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c] rounded ${
                  isActive
                    ? 'text-[#0F172A] font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#fe932c] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Compact Call & Book (Mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={`tel:${DISPATCH_PHONE_E164}`}
            aria-label="Call 24/7 Dispatch"
            className="md:hidden w-11 h-11 rounded-lg bg-[#f0edef] flex items-center justify-center text-[#0F172A] hover:bg-[#eae7e9] active:scale-95 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="min-h-[40px] sm:min-h-[44px] px-3 sm:px-4 py-2 rounded-lg bg-[#131b2e] hover:bg-[#1e2942] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c]"
          >
            <MessageCircle className="w-4 h-4 text-[#25d366] shrink-0" />
            <span>Quick Book</span>
          </button>
        </div>
      </div>
    </header>
  );
}
