import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  MessageCircle,
  Copy,
  Check,
  PhoneCall,
  Users,
  Plane,
  CalendarClock,
  Clock,
  ArrowLeftRight,
  Route,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  detectLocationsFromRouteText,
  DISPATCH_PHONE_DISPLAY,
  DISPATCH_PHONE_E164,
  estimateVictoriaFallsTravelTime,
  ROUTE_OPTIONS,
  TRAVEL_LOCATIONS,
  TravelLocationId,
} from '../data/foxTravelData';

interface BookingModalProps {
  isOpen: boolean;
  initialRoute?: string;
  onClose: () => void;
}

const COMMON_QUICK_ROUTES: {
  label: string;
  from: TravelLocationId;
  to: TravelLocationId;
}[] = [
  { label: 'VFA → Town', from: 'vfa', to: 'town' },
  { label: 'Mkhosana → Falls', from: 'mkhosana', to: 'rainforest' },
  { label: 'Town → Lodges', from: 'town', to: 'lodges' },
  { label: 'Town → Kazungula', from: 'town', to: 'kazungula' },
];

export function BookingModal({ isOpen, initialRoute, onClose }: BookingModalProps) {
  const [pickup, setPickup] = useState(initialRoute || ROUTE_OPTIONS[0].route);
  const [dropoff, setDropoff] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [when, setWhen] = useState('Today · As soon as possible');
  const [passengers, setPassengers] = useState(2);
  const [vehicle, setVehicle] = useState<'Sedan (1–3 Pax)' | 'Minivan (4–7 Pax)'>('Sedan (1–3 Pax)');
  const [copied, setCopied] = useState(false);

  const [fromLocation, setFromLocation] = useState<TravelLocationId>('vfa');
  const [toLocation, setToLocation] = useState<TravelLocationId>('town');
  const [isPeakTraffic, setIsPeakTraffic] = useState(false);

  useEffect(() => {
    if (initialRoute) {
      setPickup(initialRoute);
      const detected = detectLocationsFromRouteText(initialRoute);
      if (detected) {
        setFromLocation(detected.fromId);
        setToLocation(detected.toId);
      }
    }
  }, [initialRoute]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const travelEstimate = useMemo(
    () => estimateVictoriaFallsTravelTime(fromLocation, toLocation, isPeakTraffic),
    [fromLocation, toLocation, isPeakTraffic]
  );

  if (!isOpen) return null;

  const getLocationLabel = (id: TravelLocationId) =>
    TRAVEL_LOCATIONS.find((loc) => loc.id === id)?.label ?? id;

  const syncEstimatorToInputs = (nextFrom: TravelLocationId, nextTo: TravelLocationId) => {
    setFromLocation(nextFrom);
    setToLocation(nextTo);
    setPickup(getLocationLabel(nextFrom));
    setDropoff(getLocationLabel(nextTo));
  };

  const handlePickupChange = (value: string) => {
    setPickup(value);
    const detected = detectLocationsFromRouteText(value, dropoff);
    if (detected) {
      setFromLocation(detected.fromId);
      setToLocation(detected.toId);
    }
  };

  const handleDropoffChange = (value: string) => {
    setDropoff(value);
    const detected = detectLocationsFromRouteText(pickup, value);
    if (detected) {
      setFromLocation(detected.fromId);
      setToLocation(detected.toId);
    }
  };

  const handleSwapLocations = () => {
    syncEstimatorToInputs(toLocation, fromLocation);
  };

  const messageLines = [
    'Hi Fox Travel Taxis, I would like to book a ride:',
    `• Route / Pickup: ${pickup}`,
    dropoff.trim() ? `• Destination / Hotel: ${dropoff.trim()}` : null,
    `• Est. Travel Time: ${travelEstimate.formattedTime} (${travelEstimate.km} km${isPeakTraffic ? ' · Rush Hour' : ''})`,
    flightNumber.trim() ? `• Flight Number: ${flightNumber.trim()}` : null,
    `• Time: ${when.trim() || 'As soon as possible'}`,
    `• Passengers: ${passengers} (${vehicle})`,
  ].filter(Boolean);

  const formattedMessage = messageLines.join('\n');
  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0f172a]/55 backdrop-blur-sm p-0 md:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="w-full md:max-w-lg bg-white rounded-t-3xl md:rounded-2xl shadow-xl border border-[#e4e2e4] overflow-hidden max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag affordance on mobile */}
        <div className="md:hidden w-10 h-1.5 bg-[#e4e2e4] rounded-full mx-auto mt-2.5 shrink-0" />

        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#f0edef] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2 id="booking-modal-title" className="font-display text-base sm:text-lg font-bold text-[#0F172A] truncate">
              Customize Ride Request
            </h2>
            <p className="text-xs text-[#475569] truncate">
              Direct 24/7 Mkhosana WhatsApp dispatch
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-11 h-11 rounded-xl bg-[#f6f3f5] hover:bg-[#eae7e9] active:scale-95 flex items-center justify-center text-[#0F172A] transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto overscroll-contain">
          {/* Estimated Travel Time Calculator */}
          <section
            aria-label="Estimated Travel Time Calculator"
            className="rounded-xl bg-[#fcf8fa] border border-[#e4e2e4] p-3.5 sm:p-4 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#904d00] shrink-0" />
                <h3 className="font-display text-xs font-bold text-[#0F172A]">
                  Travel Time Estimator
                </h3>
              </div>

              <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-[#f0edef]">
                <button
                  type="button"
                  onClick={() => setIsPeakTraffic(false)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                    !isPeakTraffic
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => setIsPeakTraffic(true)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                    isPeakTraffic
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Rush Hour
                </button>
              </div>
            </div>

            {/* Origin & Destination Selectors */}
            <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-end">
              <div className="min-w-0">
                <label
                  htmlFor="estimator-from"
                  className="block text-[11px] font-semibold text-[#475569] mb-1"
                >
                  From
                </label>
                <select
                  id="estimator-from"
                  value={fromLocation}
                  onChange={(e) =>
                    syncEstimatorToInputs(e.target.value as TravelLocationId, toLocation)
                  }
                  className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-white border border-[#e4e2e4] text-base sm:text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c]"
                >
                  {TRAVEL_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.shortName}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleSwapLocations}
                aria-label="Swap origin and destination"
                className="min-h-[44px] min-w-[44px] rounded-lg bg-[#f0edef] hover:bg-[#eae7e9] active:scale-95 text-[#0F172A] flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c]"
              >
                <ArrowLeftRight className="w-4 h-4 text-[#904d00]" />
              </button>

              <div className="min-w-0">
                <label
                  htmlFor="estimator-to"
                  className="block text-[11px] font-semibold text-[#475569] mb-1"
                >
                  To
                </label>
                <select
                  id="estimator-to"
                  value={toLocation}
                  onChange={(e) =>
                    syncEstimatorToInputs(fromLocation, e.target.value as TravelLocationId)
                  }
                  className="w-full min-h-[44px] px-2.5 py-2 rounded-lg bg-white border border-[#e4e2e4] text-base sm:text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c]"
                >
                  {TRAVEL_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.shortName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Common Victoria Falls Quick Route Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:flex-wrap -mx-0.5 px-0.5 py-0.5">
              {COMMON_QUICK_ROUTES.map((preset) => {
                const isSelected =
                  fromLocation === preset.from && toLocation === preset.to;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => syncEstimatorToInputs(preset.from, preset.to)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#131b2e] text-white'
                        : 'bg-[#f0edef] text-[#475569] hover:text-[#0F172A] hover:bg-[#eae7e9]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Calculated Estimate Readout */}
            <div className="rounded-lg bg-[#131b2e] text-white p-3 flex items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5 text-xs text-[#ffdcc3]">
                  <Route className="w-3.5 h-3.5 text-[#fe932c] shrink-0" />
                  <span className="font-mono tabular-nums truncate">
                    {travelEstimate.km} km · {isPeakTraffic ? 'Peak' : 'Standard'}
                  </span>
                </div>
                <p className="text-[11px] text-[#cbd5e1] leading-snug">
                  {travelEstimate.planningNote}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[10px] text-[#cbd5e1]">Est. Drive</span>
                <span className="font-mono text-base font-bold text-[#fe932c] tabular-nums whitespace-nowrap">
                  {travelEstimate.formattedTime}
                </span>
              </div>
            </div>
          </section>

          <div>
            <label htmlFor="booking-route" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
              Route or Pickup Area
            </label>
            <input
              id="booking-route"
              type="text"
              value={pickup}
              onChange={(e) => handlePickupChange(e.target.value)}
              placeholder="e.g. Victoria Falls Airport (VFA) or Mkhosana"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#f6f3f5] border border-[#e4e2e4] text-base sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="booking-dropoff" className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                Hotel / Lodge / Drop-off
              </label>
              <input
                id="booking-dropoff"
                type="text"
                value={dropoff}
                onChange={(e) => handleDropoffChange(e.target.value)}
                placeholder="e.g. Kingdom Hotel, Shearwater"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#f6f3f5] border border-[#e4e2e4] text-base sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="booking-flight" className="flex items-center gap-1 text-xs font-semibold text-[#0F172A] mb-1.5">
                <Plane className="w-3.5 h-3.5 text-[#904d00]" />
                <span>Flight Number (Optional)</span>
              </label>
              <input
                id="booking-flight"
                type="text"
                value={flightNumber}
                onChange={(e) => setFlightNumber(e.target.value)}
                placeholder="e.g. SA040 / FN8001"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#f6f3f5] border border-[#e4e2e4] text-base sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="booking-when" className="flex items-center gap-1 text-xs font-semibold text-[#0F172A] mb-1.5">
                <CalendarClock className="w-3.5 h-3.5 text-[#904d00]" />
                <span>Pickup Date &amp; Time</span>
              </label>
              <input
                id="booking-when"
                type="text"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#f6f3f5] border border-[#e4e2e4] text-base sm:text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#fe932c] focus:bg-white"
              />
            </div>

            <div>
              <span className="flex items-center gap-1 text-xs font-semibold text-[#0F172A] mb-1.5">
                <Users className="w-3.5 h-3.5 text-[#904d00]" />
                <span>Passengers</span>
              </span>
              <div className="flex items-center gap-2 min-h-[44px]">
                <button
                  type="button"
                  onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                  className="w-11 h-11 rounded-lg bg-[#f0edef] hover:bg-[#eae7e9] active:scale-95 font-bold text-[#0F172A] transition-all"
                  aria-label="Decrease passengers"
                >
                  −
                </button>
                <span className="flex-1 text-center font-mono font-semibold text-sm tabular-nums text-[#0F172A]">
                  {passengers} {passengers === 1 ? 'Passenger' : 'Passengers'}
                </span>
                <button
                  type="button"
                  onClick={() => setPassengers((p) => Math.min(12, p + 1))}
                  className="w-11 h-11 rounded-lg bg-[#f0edef] hover:bg-[#eae7e9] active:scale-95 font-bold text-[#0F172A] transition-all"
                  aria-label="Increase passengers"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#0F172A] mb-1.5">Vehicle Preference</span>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#f0edef]">
              {(['Sedan (1–3 Pax)', 'Minivan (4–7 Pax)'] as const).map((option) => {
                const active = vehicle === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setVehicle(option)}
                    className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dispatch Message Preview */}
          <div className="rounded-xl bg-[#f6f3f5] p-3.5 border border-[#e4e2e4]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold text-[#475569]">WhatsApp Dispatch Preview</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 min-h-[32px] px-2 -mr-2 text-xs font-semibold text-[#904d00] hover:underline"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#25d366]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy text'}</span>
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-xs text-[#0F172A] leading-relaxed">
              {formattedMessage}
            </pre>
          </div>
        </div>

        <div className="px-4 pt-3 pb-4 pb-safe border-t border-[#f0edef] bg-[#fcf8fa] flex flex-col sm:flex-row gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={`tel:${DISPATCH_PHONE_E164}`}
            className="min-h-[46px] px-4 rounded-xl bg-[#f0edef] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#904d00]" />
            <span>Call {DISPATCH_PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
