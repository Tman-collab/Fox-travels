import React, { useState } from 'react';
import {
  ShieldCheck,
  Star,
  MessageCircle,
  Compass,
  PlaneLanding,
  Waves,
  Trees,
  ArrowLeftRight,
  Send,
  PlaneTakeoff,
  CheckCircle2,
  BadgeCheck,
  Luggage,
  Snowflake,
  PhoneCall,
  SlidersHorizontal,
  ArrowRight,
  CarFront,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DISPATCH_PHONE_E164,
  IMAGES,
  ROUTE_OPTIONS,
  RouteOption,
  TabId,
} from '../data/foxTravelData';
import { SmartImage } from './BrandMark';

interface BookRideViewProps {
  onNavigateTab: (tab: TabId) => void;
  onOpenBooking: (presetRoute?: string) => void;
}

function RouteIcon({ icon }: { icon: RouteOption['icon'] }) {
  switch (icon) {
    case 'plane':
      return <PlaneLanding className="w-5 h-5 text-[#904d00] shrink-0" />;
    case 'waterfall':
      return <Waves className="w-5 h-5 text-[#904d00] shrink-0" />;
    case 'trees':
      return <Trees className="w-5 h-5 text-[#904d00] shrink-0" />;
    case 'compass':
      return <ArrowLeftRight className="w-5 h-5 text-[#904d00] shrink-0" />;
  }
}

export function BookRideView({ onNavigateTab, onOpenBooking }: BookRideViewProps) {
  const [selectedRouteId, setSelectedRouteId] = useState<string>(ROUTE_OPTIONS[0].id);
  const selectedRoute =
    ROUTE_OPTIONS.find((r) => r.id === selectedRouteId) ?? ROUTE_OPTIONS[0];

  const selectedWhatsappHref = buildWhatsAppUrl(
    `Hi Fox Travel Taxis, I would like to book a ride for: ${selectedRoute.route} (Est. ${selectedRoute.fareUsd} USD)`
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Top Operational Availability Strip */}
      <div className="w-full bg-[#f6f3f5] border border-[#e4e2e4] rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-medium text-[#0F172A] min-w-0">
          <span className="font-semibold text-[#15803d] shrink-0">Open 24/7</span>
          <span aria-hidden="true" className="text-[#94a3b8]">·</span>
          <span className="text-[#475569] truncate">Victoria Falls &amp; VFA Airport</span>
        </div>
        <span className="text-xs font-semibold text-[#904d00] tabular-nums shrink-0">
          ETA &lt; 12 mins
        </span>
      </div>

      {/* Primary Desktop 12-Column Hero & Instant Route Selector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Left Column (7 cols): Hero Presentation Card */}
        <article className="lg:col-span-7 bg-white rounded-2xl border border-[#e4e2e4] overflow-hidden flex flex-col">
          <div className="relative w-full h-48 sm:h-64 lg:h-72 overflow-hidden">
            <SmartImage
              src={IMAGES.heroAirport}
              alt="Clean modern airport transfer vehicle parked outside Victoria Falls International Airport arrival terminal"
              fallbackLabel="Victoria Falls Airport (VFA) Transfers"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/90 via-[#131b2e]/35 to-transparent flex flex-col justify-end p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#fe932c] mb-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Licensed Victoria Falls Operator</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <div className="flex items-center gap-0.5 text-[#fe932c]" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  5.0 Rating · Google Verified Fleet
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="font-display text-[22px] sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-tight leading-[1.18] [text-wrap:balance]">
                Reliable Victoria Falls Taxi Services and Airport Transfers 24/7
              </h1>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                Experience prompt, comfortable, and stress-free passenger transportation across Victoria Falls. From on-time airport pickups to safari activity shuttles and rush hour city transit, our dedicated drivers ensure smooth travel every trip.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
              <a
                href={buildWhatsAppUrl('Hi Fox Travel Taxis, I would like to book a ride')}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Book Ride on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigateTab('tours-safari')}
                className="min-h-[48px] px-5 rounded-xl bg-[#f0edef] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Compass className="w-5 h-5 text-[#904d00] shrink-0" />
                <span>View Transfer Services</span>
              </button>
            </div>
          </div>
        </article>

        {/* Right Column (5 cols): Instant Fare & Route Selector + Driver Snapshot */}
        <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
          <section className="bg-white rounded-2xl border border-[#e4e2e4] p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 sm:gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#ffdcc3] flex items-center justify-center text-[#2f1500] shrink-0">
                  <CarFront className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#0F172A] leading-tight">
                    Instant Fare &amp; Route Selector
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Select route for direct WhatsApp quote · Fixed Rates
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2" role="radiogroup" aria-label="Select transfer route">
              {ROUTE_OPTIONS.map((option) => {
                const isSelected = option.id === selectedRouteId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedRouteId(option.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-150 flex items-center justify-between gap-2.5 sm:gap-3 min-h-[58px] active:scale-[0.99] ${
                      isSelected
                        ? 'bg-[#f6f3f5] border-[#904d00] shadow-xs'
                        : 'bg-white border-[#e4e2e4] hover:bg-[#fcf8fa]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <RouteIcon icon={option.icon} />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                          {option.route}
                        </p>
                        <p className="text-[11px] sm:text-xs text-[#475569] truncate">{option.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-mono text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                        {option.fareUsd}
                      </span>
                      <span className="block text-[11px] text-[#475569] tabular-nums whitespace-nowrap">
                        {option.duration}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 pt-1">
              <a
                href={selectedWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 rounded-xl bg-[#131b2e] hover:bg-[#1e2942] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
              >
                <Send className="w-4 h-4 text-[#fe932c] shrink-0" />
                <span className="truncate">
                  Book {selectedRoute.shortLabel} ({selectedRoute.fareUsd})
                </span>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking(selectedRoute.route)}
                className="w-full min-h-[44px] px-4 rounded-xl bg-[#f6f3f5] hover:bg-[#eae7e9] text-[#0F172A] font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#904d00] shrink-0" />
                <span className="truncate">Customize Flight, Time &amp; Travel Estimator</span>
              </button>
            </div>
          </section>

          {/* Quick Driver Dispatch Snapshot */}
          <div className="bg-[#f6f3f5] border border-[#e4e2e4] rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 border border-[#e4e2e4]">
                <SmartImage
                  src={IMAGES.chauffeur}
                  alt="Professional Victoria Falls local driver smiling in uniform"
                  fallbackLabel="Driver"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0F172A] truncate">
                  Fastest Response Dispatch
                </p>
                <p className="text-xs text-[#475569] truncate">
                  Mkhosana Base · Under 12 min in town
                </p>
              </div>
            </div>
            <a
              href={`tel:${DISPATCH_PHONE_E164}`}
              className="min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-white border border-[#e4e2e4] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-xs flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#904d00] shrink-0" />
              <span>Call Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Flight Arrival Tracking Guarantee + Adjacent Proof Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#e4e2e4] p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#131b2e] text-white flex items-center justify-center shrink-0">
              <PlaneTakeoff className="w-5 h-5 text-[#fe932c]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Flight Arrival Tracking Guarantee
                </h2>
                <span className="text-xs font-semibold text-[#904d00]">· Included Free</span>
              </div>
              <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                We monitor your flight arriving at Victoria Falls Airport (VFA) in real-time. Even if flights are delayed, your driver is waiting at the arrival hall with a personalized name sign. Zero waiting surcharges for delayed incoming flights.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {[
              { icon: CheckCircle2, label: 'Zero Delay Fees' },
              { icon: BadgeCheck, label: 'Nameboard Meet' },
              { icon: Luggage, label: 'Luggage Assistance' },
              { icon: Snowflake, label: 'Air-Con Clean Fleet' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="p-3 rounded-xl bg-[#f6f3f5] flex items-center gap-2"
              >
                <Icon className="w-4 h-4 text-[#15803d] shrink-0" />
                <span className="text-xs font-semibold text-[#0F172A] leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Adjacent Claim-to-Proof Google Summary Card */}
        <section className="lg:col-span-5 bg-[#131b2e] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#fe932c]">
                Official Google Business Profile
              </span>
              <span className="font-mono text-xs font-semibold text-[#25d366] tabular-nums">
                5.0 / 5.0 (9 Reviews)
              </span>
            </div>
            <h3 className="font-display text-lg font-bold leading-snug">
              “Without a doubt, this is the best taxi service in Victoria Falls.”
            </h3>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Verified Google Maps traveler feedback · Punctual VFA pickups, transparent fixed USD rates, and 24/7 Mkhosana dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigateTab('airport-transfers')}
              className="min-h-[44px] px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Fleet Standards</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('rate-card')}
              className="min-h-[44px] px-4 rounded-xl bg-[#fe932c] hover:bg-[#f5841a] text-[#2f1500] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Full USD Fare Card</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
