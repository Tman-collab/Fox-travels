import React, { useState } from 'react';
import {
  ShieldCheck,
  MessageCircle,
  Check,
  Star,
  MapPin,
  ExternalLink,
  PhoneCall,
  Headphones,
  PlaneLanding,
  Snowflake,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CORE_SERVICES,
  DISPATCH_PHONE_DISPLAY,
  DISPATCH_PHONE_E164,
  GOOGLE_MAPS_URL,
  IMAGES,
  VERIFIED_REVIEWS,
} from '../data/foxTravelData';
import { SmartImage } from './BrandMark';

interface ToursServicesViewProps {
  onOpenBooking: (presetRoute?: string) => void;
}

type ReviewFilter = 'all' | 'airport' | 'local';

export function ToursServicesView({ onOpenBooking }: ToursServicesViewProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const filteredReviews = VERIFIED_REVIEWS.filter((r) => {
    if (reviewFilter === 'all') return true;
    return r.category === reviewFilter;
  });

  return (
    <div className="space-y-8">
      {/* Core Transport Services Header */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#904d00]">
              Reliable Ground Transit &amp; Tours
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Core Transport Services
            </h1>
            <p className="text-sm sm:text-base text-[#475569] max-w-2xl">
              Prompt, comfortable private transfers, activity connections, and town rides across Victoria Falls and regional borders.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs text-[#475569] bg-[#f6f3f5] border border-[#e4e2e4] px-3.5 py-2 rounded-xl self-start">
            <ShieldCheck className="w-4 h-4 text-[#15803d] shrink-0" />
            <span>Licensed Victoria Falls operators · Direct WhatsApp dispatch</span>
          </div>
        </div>

        {/* 2-Column Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.id}
              className={`bg-white rounded-2xl border overflow-hidden flex flex-col justify-between ${
                service.featured ? 'border-[#fe932c]' : 'border-[#e4e2e4]'
              }`}
            >
              <div>
                {service.image && (
                  <div className="relative h-44 w-full overflow-hidden">
                    <SmartImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      fallbackLabel={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131b2e]/85 via-[#131b2e]/20 to-transparent flex items-end justify-between p-4">
                      <span className="text-xs font-semibold text-[#ffdcc3]">
                        {service.kicker}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-3">
                  {!service.image && (
                    <span className="block text-xs font-semibold text-[#904d00]">
                      {service.kicker}
                    </span>
                  )}
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-1 space-y-1.5">
                    <p className="text-xs font-semibold text-[#475569]">Service Scope</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.scopes.map((scope) => (
                        <div
                          key={scope}
                          className="flex items-start gap-2 p-2 rounded-lg bg-[#f6f3f5]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#904d00] mt-0.5 shrink-0" />
                          <span className="text-xs font-medium text-[#0F172A] leading-snug">
                            {scope}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 sm:pb-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-3 py-2.5 rounded-xl bg-[#f0edef] text-xs">
                  <span className="font-medium text-[#475569]">Indicative Fare</span>
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    {service.fareSummary}
                  </span>
                </div>

                <div className="flex gap-2">
                  <a
                    href={buildWhatsAppUrl(service.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[46px] px-3.5 sm:px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-colors active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span className="truncate">{service.ctaLabel}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="min-h-[46px] px-3.5 rounded-xl bg-[#f6f3f5] hover:bg-[#eae7e9] text-[#0F172A] text-xs font-semibold shrink-0 transition-colors"
                  >
                    Customize
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Customer Testimonials Section */}
      <section className="space-y-5 pt-2">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#904d00]">
              Verified Google Maps Reviews
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0F172A] tracking-tight">
              What Travelers Say About Fox Travel Taxis
            </h2>
            <p className="text-sm text-[#475569]">
              Authentic, unedited feedback from visitors and locals navigating Victoria Falls and regional transfers.
            </p>
          </div>

          {/* Interactive Review Filter Tabs */}
          <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#f0edef] min-w-full sm:min-w-0">
              {(
                [
                  { id: 'all', label: `All (${VERIFIED_REVIEWS.length})` },
                  { id: 'airport', label: 'Airport & Tours' },
                  { id: 'local', label: 'Local & Rush Hour' },
                ] as const
              ).map((tab) => {
                const active = reviewFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`flex-1 sm:flex-initial min-h-[42px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Victoria Falls Gorge Editorial Visual Strip */}
        <div className="relative rounded-2xl overflow-hidden bg-[#131b2e] text-white h-40 sm:h-48">
          <SmartImage
            src={IMAGES.fallsGorge}
            alt="Victoria Falls mist rising into afternoon sunlight over the Zambezi gorge"
            fallbackLabel="Victoria Falls, Zimbabwe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131b2e]/90 via-[#131b2e]/55 to-transparent flex flex-col justify-end p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#ffdcc3] font-medium">
              <span className="font-semibold text-[#fe932c]">Victoria Falls, ZW</span>
              <span aria-hidden="true">·</span>
              <span>Serving VFA Airport · Resorts · Safaris</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">5.0 Rating</span>
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-white mt-1">
              Reliable 24/7 transfers trusted across the resort town
            </p>
          </div>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl border border-[#e4e2e4] p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#f0edef] text-[#0F172A] font-bold text-xs flex items-center justify-center shrink-0">
                      {review.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0F172A] truncate">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#475569] truncate">
                        {review.originOrContext}
                      </p>
                    </div>
                  </div>
                  <div className="flex text-[#fe932c] shrink-0" aria-label="5 stars">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-sm text-[#0F172A] leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="pt-3 border-t border-[#f0edef] flex items-center justify-between text-xs text-[#475569]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#904d00]" />
                  <span>{review.tripTag}</span>
                </span>
                <time dateTime={review.dateIso} className="tabular-nums">
                  {review.dateLabel}
                </time>
              </div>
            </article>
          ))}
        </div>

        {/* Google Verification + Dispatch Concierge Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#e4e2e4] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#f6f3f5] flex items-center justify-center text-[#904d00] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#0F172A]">
                    Google Business Profile
                  </p>
                  <p className="text-xs text-[#475569]">5.0 ★★★★★ · Official Listing</p>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              All reviews are publicly verified on our official Google Business profile. We take pride in transparent, top-tier hospitality for every passenger.
            </p>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] w-full rounded-xl bg-[#f0edef] hover:bg-[#eae7e9] text-[#0F172A] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <span>Verify All Reviews on Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 bg-[#131b2e] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#fe932c]">
                <Headphones className="w-4 h-4" />
                <span>Dispatch Concierge · Available 24/7</span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold">
                Ready to Experience 5-Star Victoria Falls Travel?
              </h3>
              <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed">
                Need a custom itinerary, multi-day vehicle charter, or airport pickup? Connect directly with dispatch.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <PlaneLanding className="w-4 h-4 text-[#25d366]" />
                  Free Flight Tracking
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Snowflake className="w-4 h-4 text-[#25d366]" />
                  Air-Conditioned Fleet
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={buildWhatsAppUrl('Hi Fox Travel Taxis, I would like to book a ride or custom charter')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#25d366] hover:bg-[#1da851] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Ride on WhatsApp</span>
              </a>
              <a
                href={`tel:${DISPATCH_PHONE_E164}`}
                className="min-h-[46px] px-4 rounded-xl bg-white hover:bg-[#f0edef] text-[#0F172A] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#904d00]" />
                <span>Call {DISPATCH_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
