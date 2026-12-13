import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { BottomNav } from './components/BottomNav';
import { BookRideView } from './components/BookRideView';
import { AirportTransfersView } from './components/AirportTransfersView';
import { ToursServicesView } from './components/ToursServicesView';
import { FaresRateCardView } from './components/FaresRateCardView';
import { ContactCoverageView } from './components/ContactCoverageView';
import { BookingModal } from './components/BookingModal';
import {
  BASE_ADDRESS,
  DISPATCH_PHONE_DISPLAY,
  DISPATCH_PHONE_E164,
  GOOGLE_MAPS_URL,
  TabId,
} from './data/foxTravelData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('book-ride');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPresetRoute, setBookingPresetRoute] = useState<string | undefined>(undefined);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab]);

  const handleOpenBooking = (presetRoute?: string) => {
    setBookingPresetRoute(presetRoute);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#fcf8fa] text-[#0F172A] overflow-x-clip">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenBooking={handleOpenBooking}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-5 pb-20 md:pb-12">
        {activeTab === 'book-ride' && (
          <BookRideView
            onNavigateTab={setActiveTab}
            onOpenBooking={handleOpenBooking}
          />
        )}
        {activeTab === 'airport-transfers' && (
          <AirportTransfersView onOpenBooking={handleOpenBooking} />
        )}
        {activeTab === 'tours-safari' && (
          <ToursServicesView onOpenBooking={handleOpenBooking} />
        )}
        {activeTab === 'rate-card' && (
          <FaresRateCardView onOpenBooking={handleOpenBooking} />
        )}
        {activeTab === 'contact-fleet' && (
          <ContactCoverageView onOpenBooking={handleOpenBooking} />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e4e2e4] bg-white/70 pb-24 md:pb-6">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 sm:gap-4 text-xs text-[#475569]">
          <div className="space-y-1">
            <p className="font-semibold text-[#0F172A]">Fox Travel Taxis · Victoria Falls</p>
            <p className="leading-relaxed">{BASE_ADDRESS}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <a
              href={`tel:${DISPATCH_PHONE_E164}`}
              className="hover:text-[#0F172A] font-semibold text-[#0F172A] py-1"
            >
              {DISPATCH_PHONE_DISPLAY}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] font-medium py-1"
            >
              Google Maps (5.0 ★)
            </a>
            <span aria-hidden="true">·</span>
            <span>Open 24/7</span>
          </div>
        </div>
      </footer>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <BookingModal
        isOpen={bookingOpen}
        initialRoute={bookingPresetRoute}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
