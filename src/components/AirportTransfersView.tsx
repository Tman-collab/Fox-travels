import React from 'react';
import {
  Star,
  ExternalLink,
  MapPin,
  Timer,
  BadgeDollarSign,
  ShieldCheck,
  Clock,
  Building2,
  Hotel,
  MessageCircle,
  PhoneCall,
  PlaneLanding,
  CheckCircle2,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DISPATCH_PHONE_DISPLAY,
  DISPATCH_PHONE_E164,
  GOOGLE_MAPS_URL,
  IMAGES,
  VERIFIED_REVIEWS,
} from '../data/foxTravelData';
import { SmartImage } from './BrandMark';

interface AirportTransfersViewProps {
  onOpenBooking: (presetRoute?: string) => void;
}

export function AirportTransfersView({ onOpenBooking }: AirportTransfersViewProps) {
  const airportReviews = VERIFIED_REVIEWS.slice(3, 6);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-[#904d00]">
          Verified Reputation &amp; Airport Fleet Credentials
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight [text-wrap:balance]">
          Trusted by International Travelers &amp; Victoria Falls Locals
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
          Direct Victoria Falls Airport (VFA) ground transportation, reliable safari connections, and transparent town fares backed by proven local service.
        </p>
      </div>

      {/* Top Desktop Grid: Google Trust Card + Flagship VFA Minivan Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Google Trust & Metrics (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <section className="bg-white rounded-2xl border border-[#e4e2e4] p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#f6f3f5] flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[#fe932c]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                    <span className="font-mono text-base font-bold text-[#0F172A] ml-1 tabular-nums">
                      5.0
                    </span>
                  </div>
                  <p className="text-xs text-[#475569]">Official Google Business Profile</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#15803d] tabular-nums">
                100% Score
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                5.0 Google Rating (9 Verified Traveler Reviews)
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                100% verified traveler feedback for Victoria Falls Airport (VFA) transfers, hotel drop-offs, and safari lodge shuttles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl bg-[#f0edef] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 rounded-xl bg-[#131b2e] hover:bg-[#1e2942] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#fe932c]" />
                <span>Verify on Google Maps</span>
              </a>
            </div>
          </section>

          {/* 3-Column Trust Metrics Strip */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-white rounded-2xl border border-[#e4e2e4] p-2.5 sm:p-3.5 text-center">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#f6f3f5] flex flex-col items-center justify-center">
              <Timer className="w-5 h-5 text-[#15803d] mb-1 shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold text-[#0F172A] tabular-nums">100%</span>
              <span className="text-[10px] sm:text-[11px] text-[#475569] mt-0.5 leading-tight">On-Time Dispatch</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#f6f3f5] flex flex-col items-center justify-center">
              <BadgeDollarSign className="w-5 h-5 text-[#904d00] mb-1 shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold text-[#0F172A]">Zero</span>
              <span className="text-[10px] sm:text-[11px] text-[#475569] mt-0.5 leading-tight">Hidden Fees</span>
            </div>
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#f6f3f5] flex flex-col items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#131b2e] mb-1 shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold text-[#0F172A]">Licensed</span>
              <span className="text-[10px] sm:text-[11px] text-[#475569] mt-0.5 leading-tight">VFA Operator</span>
            </div>
          </div>
        </div>

        {/* Flagship VFA Airport Minivan Card (6 cols) */}
        <article className="lg:col-span-6 bg-white rounded-2xl border border-[#e4e2e4] overflow-hidden flex flex-col justify-between">
          <div className="relative h-48 sm:h-52 overflow-hidden">
            <SmartImage
              src={IMAGES.airportMinivan}
              alt="Private white air-conditioned passenger minivan at Victoria Falls International Airport"
              fallbackLabel="VFA Airport Private Minivan"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/25 to-transparent flex items-end justify-between p-4 text-white">
              <div className="flex items-center gap-2">
                <PlaneLanding className="w-5 h-5 text-[#fe932c]" />
                <span className="text-sm font-semibold">VFA Terminal Meet &amp; Greet</span>
              </div>
              <span className="text-xs font-mono font-semibold text-[#25d366]">Synced 24/7</span>
            </div>
          </div>

          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#0F172A]">
                Private Victoria Falls Airport (VFA) Transfers
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Your driver tracks incoming commercial and charter flights, waits directly outside international arrivals with a nameboard, and transfers you in air-conditioned comfort.
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-[#0F172A] font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>Kingdom &amp; Shearwater</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>Vic Falls Safari Lodge</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>Elephant Hills Resort</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#15803d] shrink-0" />
                  <span>Fixed $30–$35 USD Sedan</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildWhatsAppUrl(
                  'Hi Fox Travel Taxis, I would like to book a Victoria Falls Airport (VFA) Transfer'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book VFA Pickup</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking('Victoria Falls Airport (VFA) to Town / Hotels')}
                className="min-h-[46px] px-4 rounded-xl bg-[#f0edef] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-xs transition-colors"
              >
                Enter Flight Details
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Fleet Reliability Standards */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          Fleet Reliability Standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-[#e4e2e4] p-5 flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#ffdcc3] text-[#2f1500] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A] leading-snug">
                Open 24/7 for Early Morning &amp; Late Night Flights
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                Whether arriving on early regional connections or late-night departures, our dispatch desk monitors flight schedules around the clock.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#e4e2e4] p-5 flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#131b2e] text-white flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-[#fe932c]" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A] leading-snug">
                Dedicated Local Fleet Based in Mkhosana Township
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                Centrally stationed in Mkhosana Township, Victoria Falls, ensuring rapid response times to any residential or commercial address within minutes.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#e4e2e4] p-5 flex gap-3.5 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#f0edef] text-[#0F172A] flex items-center justify-center shrink-0">
              <Hotel className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A] leading-snug">
                Punctual Pickups for Hotels, Lodges &amp; VFA
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                Guaranteed punctual pickups for Kingdom Hotel, Victoria Falls Safari Lodge, Elephant Hills, Shearwater Village, and international flights at VFA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Traveler Airport Feedback + Dispatch Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Recent Traveler Feedback
            </h2>
            <span className="text-xs text-[#475569]">9 Verified Google Reviews</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {airportReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl border border-[#e4e2e4] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-0.5 text-[#fe932c]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#0F172A] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-[#f0edef]">
                  <div className="w-8 h-8 rounded-full bg-[#131b2e] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F172A] truncate">
                      {review.author}
                    </p>
                    <p className="text-[11px] text-[#475569] truncate">
                      {review.originOrContext}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Quick Conversion Banner */}
        <section className="lg:col-span-4 bg-[#131b2e] text-white rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[#25d366]">
              Fast 2-Minute Confirmation
            </span>
            <h3 className="font-display text-lg font-bold leading-snug">
              Need a punctual transfer right now?
            </h3>
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Connect immediately with our Mkhosana dispatcher. Fixed rates quoted upfront in USD or ZWG before you ride.
            </p>
          </div>
          <div className="space-y-2">
            <a
              href={buildWhatsAppUrl('Hi Fox Travel Taxis, I would like to book a ride')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] w-full rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Ride on WhatsApp</span>
            </a>
            <a
              href={`tel:${DISPATCH_PHONE_E164}`}
              className="min-h-[44px] w-full rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#fe932c]" />
              <span>Call Desk: {DISPATCH_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
