import React, { useState } from 'react';
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  Clock,
  PlaneTakeoff,
  Building2,
  Droplets,
  Home,
  Trees,
  Ship,
  Snowflake,
  Luggage,
  ShieldCheck,
  Headphones,
  ExternalLink,
} from 'lucide-react';
import {
  BASE_ADDRESS,
  buildWhatsAppUrl,
  COVERAGE_HUBS,
  CoverageHub,
  DISPATCH_PHONE_DISPLAY,
  DISPATCH_PHONE_E164,
  GOOGLE_MAPS_URL,
  IMAGES,
} from '../data/foxTravelData';
import { SmartImage } from './BrandMark';

interface ContactCoverageViewProps {
  onOpenBooking: (presetRoute?: string) => void;
}

function HubIcon({ id }: { id: string }) {
  switch (id) {
    case 'hub-vfa':
      return <PlaneTakeoff className="w-5 h-5" />;
    case 'hub-town':
      return <Building2 className="w-5 h-5" />;
    case 'hub-rainforest':
      return <Droplets className="w-5 h-5" />;
    case 'hub-mkhosana':
      return <Home className="w-5 h-5" />;
    case 'hub-lodges':
      return <Trees className="w-5 h-5" />;
    default:
      return <Ship className="w-5 h-5" />;
  }
}

export function ContactCoverageView({ onOpenBooking }: ContactCoverageViewProps) {
  const [selectedHub, setSelectedHub] = useState<CoverageHub>(COVERAGE_HUBS[4]); // Default to VFA Airport

  const baseHub = COVERAGE_HUBS[0]; // Mkhosana Base

  return (
    <div className="space-y-6">
      {/* Top Dispatch HQ Header Card */}
      <section className="bg-white rounded-2xl border border-[#e4e2e4] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#15803d]">
            <span>DISPATCH HQ LIVE</span>
            <span aria-hidden="true" className="text-[#94a3b8]">·</span>
            <span className="text-[#904d00]">24/7 Coverage · Zone VF-01</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            VICTORIA FALLS · FOX TRAVEL TAXIS
          </h1>
          <p className="text-sm text-[#475569] max-w-xl">
            Direct telephone dispatch, Mkhosana &amp; Chinotimba township hubs, VFA Airport transfers, and cross-border safari connections.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0 lg:w-[420px]">
          <a
            href={`tel:${DISPATCH_PHONE_E164}`}
            className="min-h-[48px] px-4 rounded-xl bg-[#131b2e] hover:bg-[#1e2942] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#fe932c]" />
            <span>Call {DISPATCH_PHONE_DISPLAY}</span>
          </a>
          <a
            href={buildWhatsAppUrl('Hi Fox Travel Taxis, I would like to book a ride')}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Main 12-Col Grid: Interactive Coverage Map & Base Info (Left 6) + Coverage Directory (Right 6) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Interactive Coverage Radius Schematic + Physical Address */}
        <div className="lg:col-span-6 space-y-5">
          <section className="bg-white rounded-2xl border border-[#e4e2e4] overflow-hidden">
            {/* Interactive Victoria Falls Coverage Vector Map */}
            <div className="relative h-64 sm:h-72 bg-[#131b2e] overflow-hidden p-4 flex flex-col justify-between">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full opacity-90"
                aria-hidden="true"
              >
                {/* Topographic Grid */}
                <defs>
                  <pattern id="vf-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#vf-grid)" />

                {/* Zambezi River Arc */}
                <path
                  d="M 0 14 Q 35 18, 60 28 T 100 44"
                  fill="none"
                  stroke="#38bdf8"
                  strokeOpacity="0.28"
                  strokeWidth="3.5"
                />
                {/* Highway Corridor Lines */}
                <path
                  d={`M ${baseHub.mapX} ${baseHub.mapY} L 16 26`}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.9"
                  strokeDasharray="1.8 1.4"
                />
                <path
                  d={`M ${baseHub.mapX} ${baseHub.mapY} L 72 78`}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.9"
                  strokeDasharray="1.8 1.4"
                />
                <path
                  d={`M ${baseHub.mapX} ${baseHub.mapY} L 70 34`}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.9"
                  strokeDasharray="1.8 1.4"
                />

                {/* Active Route Line from Mkhosana Base to Selected Hub */}
                {selectedHub.id !== baseHub.id && (
                  <line
                    x1={baseHub.mapX}
                    y1={baseHub.mapY}
                    x2={selectedHub.mapX}
                    y2={selectedHub.mapY}
                    stroke="#fe932c"
                    strokeWidth="1.4"
                  />
                )}

                {/* Radius Rings around Mkhosana Base */}
                <circle
                  cx={baseHub.mapX}
                  cy={baseHub.mapY}
                  r="14"
                  fill="none"
                  stroke="#fe932c"
                  strokeOpacity="0.22"
                  strokeWidth="0.6"
                />
                <circle
                  cx={baseHub.mapX}
                  cy={baseHub.mapY}
                  r="28"
                  fill="none"
                  stroke="#fe932c"
                  strokeOpacity="0.12"
                  strokeWidth="0.6"
                />
              </svg>

              {/* Interactive Hub Pins — compact non-overlapping dots on mobile, full labels on sm+ */}
              {COVERAGE_HUBS.map((hub) => {
                const isBase = hub.id === baseHub.id;
                const isSelected = hub.id === selectedHub.id;
                const shortName = hub.name.split(' (')[0].replace('Victoria Falls ', '');
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    aria-label={`Select ${hub.name}`}
                    style={{ left: `${hub.mapX}%`, top: `${hub.mapY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fe932c] ${
                      isSelected ? 'z-20' : 'z-10'
                    }`}
                  >
                    {/* Mobile marker (< sm): crisp circle dot + label only for selected pin */}
                    <span
                      className={`sm:hidden flex items-center gap-1 rounded-full transition-all ${
                        isSelected
                          ? 'bg-[#fe932c] text-[#2f1500] px-2 py-1 text-[10px] font-bold shadow-md'
                          : isBase
                          ? 'w-4 h-4 bg-[#25d366] ring-4 ring-[#25d366]/30'
                          : 'w-3.5 h-3.5 bg-white/90 ring-4 ring-white/20'
                      }`}
                    >
                      {isSelected && (
                        <>
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="whitespace-nowrap">{shortName}</span>
                        </>
                      )}
                    </span>

                    {/* Desktop / tablet marker (sm+): full labeled pin */}
                    <span
                      className={`hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold whitespace-nowrap transition-all ${
                        isSelected
                          ? 'bg-[#fe932c] text-[#2f1500] shadow-md scale-105'
                          : isBase
                          ? 'bg-[#25d366] text-[#0F172A] shadow-sm'
                          : 'bg-[#1e2942]/90 text-white border border-white/15 hover:bg-[#2a3858]'
                      }`}
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span>{shortName}</span>
                    </span>
                  </button>
                );
              })}

              {/* Top Overlay Badges */}
              <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
                <div className="bg-[#0F172A]/85 backdrop-blur-md text-white px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-[#fe932c] shrink-0" />
                  <span className="truncate">Mkhosana Base · VF-01</span>
                </div>
                <span className="bg-white/95 text-[#0F172A] px-2.5 py-1 rounded-lg text-[11px] font-semibold tabular-nums shrink-0">
                  5–8 min ETA
                </span>
              </div>

              {/* Selected Hub Quick Action Bar */}
              <div className="relative z-10 bg-[#0F172A]/90 backdrop-blur-md border border-white/10 rounded-xl p-2.5 sm:p-3 flex items-center justify-between gap-2.5 text-white">
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate">{selectedHub.name}</p>
                  <p className="text-[11px] text-[#cbd5e1] tabular-nums truncate">
                    {selectedHub.time} · {selectedHub.distance} · Est. {selectedHub.fareEstimate}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Fox Travel Taxis, I need a pickup/transfer to ${selectedHub.name} (${selectedHub.fareEstimate} est.)`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-3.5 rounded-lg bg-[#25d366] hover:bg-[#1da851] text-white text-xs font-semibold flex items-center gap-1 shrink-0 transition-colors"
                >
                  <span>Book</span>
                </a>
              </div>
            </div>

            {/* Mobile Horizontal Hub Quick Switcher */}
            <div className="sm:hidden border-b border-[#f0edef] px-3.5 py-2.5 bg-[#fcf8fa]">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {COVERAGE_HUBS.map((hub) => {
                  const active = hub.id === selectedHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHub(hub)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'bg-[#131b2e] text-white'
                          : 'bg-[#f0edef] text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {hub.name.split(' (')[0].replace('Victoria Falls ', '')}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-[#904d00] mb-0.5">
                    Physical Base Address
                  </span>
                  <p className="font-display text-sm sm:text-base font-bold text-[#0F172A]">
                    {BASE_ADDRESS}
                  </p>
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 rounded-lg bg-[#f6f3f5] hover:bg-[#eae7e9] text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1 shrink-0 transition-colors"
                >
                  <span>Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-xl bg-[#f6f3f5] p-3.5 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                    <Clock className="w-4 h-4 text-[#904d00]" />
                    Operating Hours
                  </span>
                  <span className="font-semibold text-[#15803d]">Open 24/7</span>
                </div>
                <p className="text-xs text-[#475569]">
                  Open 24 hours daily, 7 days a week (Monday to Sunday, including public holidays)
                </p>
              </div>

              <div className="text-xs text-[#475569] flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                <span className="font-semibold text-[#0F172A]">Coverage Radius:</span>
                <span>Urban Township</span>
                <span aria-hidden="true">·</span>
                <span>VFA Airport</span>
                <span aria-hidden="true">·</span>
                <span>Botswana Border Transit</span>
                <span aria-hidden="true">·</span>
                <span>Zambezi National Park</span>
              </div>
            </div>
          </section>

          {/* Regional Fleet & Driver Visual Card */}
          <section className="bg-white rounded-2xl border border-[#e4e2e4] overflow-hidden">
            <div className="relative h-44 w-full overflow-hidden">
              <SmartImage
                src={IMAGES.safariHighway}
                alt="Clean white passenger transfer van along an acacia-lined Zimbabwean road near Victoria Falls"
                fallbackLabel="Township to Zambezi Wilds Fleet"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/85 via-transparent to-transparent flex items-end p-4">
                <div>
                  <span className="text-xs font-semibold text-[#ffdcc3]">
                    Licensed Passenger Fleet
                  </span>
                  <p className="font-display text-lg font-bold text-white">
                    Township to Zambezi Wilds
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#f6f3f5]">
                <Snowflake className="w-5 h-5 text-[#131b2e] mx-auto mb-1" />
                <span className="block text-xs font-bold text-[#0F172A]">Air-Conditioned</span>
                <span className="block text-[11px] text-[#475569]">All-weather comfort</span>
              </div>
              <div className="p-3 rounded-xl bg-[#f6f3f5]">
                <Luggage className="w-5 h-5 text-[#131b2e] mx-auto mb-1" />
                <span className="block text-xs font-bold text-[#0F172A]">Full Luggage Boot</span>
                <span className="block text-[11px] text-[#475569]">Airport-ready capacity</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Coverage Directory + Operating Credentials + Immediate Pickup */}
        <div className="lg:col-span-6 space-y-5">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Coverage Directory
                </h2>
                <p className="text-xs text-[#475569]">
                  Select any destination to preview route timing from Mkhosana Base
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {COVERAGE_HUBS.map((hub) => {
                const isSelected = hub.id === selectedHub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    className={`w-full text-left rounded-2xl border p-4 flex items-center justify-between gap-3 transition-all ${
                      isSelected
                        ? 'bg-[#f6f3f5] border-[#904d00]'
                        : 'bg-white border-[#e4e2e4] hover:bg-[#fcf8fa]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#131b2e] text-[#fe932c]'
                            : 'bg-[#f0edef] text-[#0F172A]'
                        }`}
                      >
                        <HubIcon id={hub.id} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0F172A] truncate">{hub.name}</p>
                        <p className="text-xs text-[#475569] truncate">{hub.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block font-mono text-xs font-bold text-[#904d00] tabular-nums">
                        {hub.time}
                      </span>
                      <span className="block text-[11px] text-[#475569] tabular-nums">
                        {hub.distance} · {hub.fareEstimate}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Operating Authority */}
          <section className="bg-[#f0edef] rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#0F172A]">
              <ShieldCheck className="w-5 h-5 text-[#904d00]" />
              <h3 className="font-display text-sm font-bold">
                Verified Operating Credentials
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#0F172A] font-medium">
              Licensed Local Taxi &amp; Tourism Transfer Operator · Victoria Falls Municipal Perimeter, Zimbabwe
            </p>
            <p className="text-xs text-[#475569] leading-relaxed">
              Commercial passenger operating authority covering Victoria Falls municipal zones, VFA Airport arrivals, safari lodge corridors, and Kazungula cross-border connections.
            </p>
          </section>

          {/* Direct Call-Out Assistance Banner */}
          <section className="bg-[#131b2e] text-white rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <Headphones className="w-5 h-5 text-[#fe932c]" />
              <h3 className="font-display text-lg font-bold">Need an immediate pickup?</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
              Our dispatch desk monitors airport flight delays and late border arrivals 24/7. Choose direct call, WhatsApp, or customize your pickup details below.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`tel:${DISPATCH_PHONE_E164}`}
                className="min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#f0edef] text-[#0F172A] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#904d00]" />
                <span>{DISPATCH_PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking(selectedHub.name)}
                className="min-h-[46px] px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book {selectedHub.name.split(' ')[0]} Ride</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
