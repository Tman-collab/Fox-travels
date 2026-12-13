import React, { useState } from 'react';
import {
  Search,
  MessageCircle,
  Users,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  RATE_CARD_ITEMS,
  RateCardItem,
} from '../data/foxTravelData';

interface FaresRateCardViewProps {
  onOpenBooking: (presetRoute?: string) => void;
}

type CategoryFilter = 'all' | 'airport' | 'town' | 'safari';
type VehicleTier = 'sedan' | 'minivan';

export function FaresRateCardView({ onOpenBooking }: FaresRateCardViewProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [vehicle, setVehicle] = useState<VehicleTier>('sedan');
  const [tripType, setTripType] = useState<'oneway' | 'roundtrip'>('oneway');
  const [query, setQuery] = useState('');

  const filteredRates = RATE_CARD_ITEMS.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.route.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const formatRange = (item: RateCardItem) => {
    const base = vehicle === 'sedan' ? item.sedanUsd : item.minivanUsd;
    const mult = tripType === 'roundtrip' ? 2 : 1;
    const min = base[0] * mult;
    const max = base[1] * mult;
    return `$${min} – $${max} USD`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Transparent Pricing Promise */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#904d00]">
            Transparent Fixed Rates · USD &amp; ZWG Accepted
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Victoria Falls Fare Guide &amp; Estimator
          </h1>
          <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
            No surge pricing, no hidden flight-delay fees, and upfront rate confirmation before your driver departs Mkhosana Base.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#0F172A] font-medium bg-[#f6f3f5] border border-[#e4e2e4] px-3.5 py-2.5 rounded-xl self-start">
          <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
          <span>Fixed route quotes locked on WhatsApp</span>
        </div>
      </div>

      {/* Controls Bar: Vehicle Tier, Trip Type, Category Filters & Search */}
      <div className="bg-white rounded-2xl border border-[#e4e2e4] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search route, hotel, or border..."
              aria-label="Filter routes"
              className="w-full min-h-[44px] pl-10 pr-3.5 rounded-xl bg-[#f6f3f5] border border-[#e4e2e4] text-base sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c] focus:bg-white"
            />
          </div>

          {/* Vehicle Class Toggle */}
          <div className="md:col-span-4 flex items-center gap-1 p-1 rounded-xl bg-[#f0edef]">
            <button
              type="button"
              onClick={() => setVehicle('sedan')}
              className={`flex-1 min-h-[42px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all ${
                vehicle === 'sedan'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>Sedan (1–3)</span>
            </button>
            <button
              type="button"
              onClick={() => setVehicle('minivan')}
              className={`flex-1 min-h-[42px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all ${
                vehicle === 'minivan'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>Minivan (4–7)</span>
            </button>
          </div>

          {/* One-Way vs Round-Trip */}
          <div className="md:col-span-3 flex items-center gap-1 p-1 rounded-xl bg-[#f0edef]">
            <button
              type="button"
              onClick={() => setTripType('oneway')}
              className={`flex-1 min-h-[42px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                tripType === 'oneway'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              One-Way
            </button>
            <button
              type="button"
              onClick={() => setTripType('roundtrip')}
              className={`flex-1 min-h-[42px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                tripType === 'roundtrip'
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              Return (2×)
            </button>
          </div>
        </div>

        {/* Category Filter Tabs — smooth horizontal scroll on mobile */}
        <div className="flex items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar sm:flex-wrap -mx-1 px-1">
          {(
            [
              { id: 'all', label: 'All Routes' },
              { id: 'airport', label: 'VFA Airport' },
              { id: 'town', label: 'Town & Rainforest' },
              { id: 'safari', label: 'Safari & Cross-Border' },
            ] as const
          ).map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#131b2e] text-white'
                    : 'bg-[#f6f3f5] text-[#475569] hover:text-[#0F172A] hover:bg-[#eae7e9]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rate Card List / Grid */}
      {filteredRates.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#e4e2e4] p-6 sm:p-8 text-center space-y-3">
          <p className="font-display text-base font-bold text-[#0F172A]">
            No matching standard routes found
          </p>
          <p className="text-sm text-[#475569]">
            Need a custom pickup or multi-stop itinerary? Send your route directly to our dispatch desk.
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking(query)}
            className="min-h-[44px] px-5 rounded-xl bg-[#25d366] text-white font-semibold text-sm inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Request Custom Quote</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {filteredRates.map((item) => {
            const fareLabel = formatRange(item);
            const whatsappHref = buildWhatsAppUrl(
              `Hi Fox Travel Taxis, I would like to lock a ${
                tripType === 'roundtrip' ? 'Return' : 'One-Way'
              } ${vehicle === 'sedan' ? 'Sedan (1-3 pax)' : 'Minivan (4-7 pax)'} ride for: ${
                item.route
              } (${fareLabel})`
            );

            return (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-[#e4e2e4] p-4 sm:p-5 flex flex-col justify-between gap-3.5 sm:gap-4 hover:border-[#fe932c] transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3">
                  <div className="space-y-1 min-w-0">
                    <h2 className="font-display text-[15px] sm:text-base font-bold text-[#0F172A] leading-snug">
                      {item.route}
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.notes}</p>
                  </div>
                  <div className="flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start gap-2 shrink-0 pt-1 sm:pt-0">
                    <span className="font-mono text-base font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                      {fareLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#475569] tabular-nums whitespace-nowrap">
                      <Clock className="w-3 h-3 shrink-0" />
                      {item.duration} · {item.distance}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#f0edef]">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#131b2e] hover:bg-[#1e2942] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25d366]" />
                    <span>Lock Fare on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(item.route)}
                    className="min-h-[44px] px-3.5 rounded-xl bg-[#f6f3f5] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-xs inline-flex items-center gap-1 transition-colors"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#904d00]" />
                    <span>Details</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Multi-Day / Custom Charter Callout */}
      <div className="bg-[#f6f3f5] border border-[#e4e2e4] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            Planning multiple activities or a full-day Victoria Falls charter?
          </h3>
          <p className="text-xs sm:text-sm text-[#475569]">
            Bundle your VFA Airport return, Rainforest tour, sunset cruise jetty, and Boma dinner transfers for a single discounted package rate.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onOpenBooking('Full-Day / Multi-Stop Victoria Falls Package')}
          className="min-h-[46px] px-5 rounded-xl bg-[#fe932c] hover:bg-[#f5841a] text-[#2f1500] font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
        >
          <span>Request Bundle Quote</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
