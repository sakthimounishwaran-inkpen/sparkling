import { ArrowUpRight } from 'lucide-react';
import type { AgencyStats, ServiceVertical } from '../types/agency';

interface WhatWeDoSectionProps {
  services: ServiceVertical[];
  stats: AgencyStats | null;
  loading: boolean;
  onSelectVertical: (verticalTitle: string, anchor: string) => void;
}

export function WhatWeDoSection({
  services,
  stats,
  loading,
  onSelectVertical,
}: WhatWeDoSectionProps) {
  return (
    <section
      id="what-we-do"
      className="bg-[#FFF6F1] text-[#141210] max-w-[1220px] mx-auto px-6 md:px-10 pt-8 pb-20 md:pb-28"
    >
      <div className="text-center max-w-[740px] mx-auto">
        <h2 className="font-display text-[36px] md:text-[48px] tracking-[0.03em] text-[#141210] uppercase">
          WHAT WE DO
        </h2>
        <p className="mt-4 text-[15px] md:text-[16px] leading-[1.7] text-[#58524C]">
          Five integrated entertainment verticals connecting South India’s defining artists with
          theatrical cinema, marquee live experiences, independent music, and national brands.
        </p>
      </div>

      {/* Live agency metrics strip — crisp unboxed hairline layout with tabular numerals */}
      <div className="mt-12 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-[#141210]/12 divide-y lg:divide-y-0 lg:divide-x divide-[#141210]/12">
        <div className="py-6 px-4 md:px-6 text-center">
          <div className="font-display text-[36px] md:text-[44px] leading-none text-[#141210] tabular-nums">
            {loading || !stats ? '—' : stats.representedArtists}
          </div>
          <div className="mt-2 text-[13px] text-[#58524C]">Represented Artists</div>
        </div>
        <div className="py-6 px-4 md:px-6 text-center">
          <div className="font-display text-[36px] md:text-[44px] leading-none text-[#141210] tabular-nums">
            {loading || !stats ? '—' : stats.activeProductions}
          </div>
          <div className="mt-2 text-[13px] text-[#58524C]">Featured Slate &amp; Events</div>
        </div>
        <div className="py-6 px-4 md:px-6 text-center">
          <div className="font-display text-[36px] md:text-[44px] leading-none text-[#B5720C] tabular-nums">
            {loading || !stats ? '—' : stats.brandCampaigns}
          </div>
          <div className="mt-2 text-[13px] text-[#58524C]">Active Brand Campaigns</div>
        </div>
        <div className="py-6 px-4 md:px-6 text-center">
          <div className="font-display text-[36px] md:text-[44px] leading-none text-[#141210] tabular-nums">
            {loading || !stats ? '—' : stats.liveInquiriesToday}
          </div>
          <div className="mt-2 text-[13px] text-[#58524C]">Live Partner Briefs Today</div>
        </div>
      </div>

      {/* Asymmetric Editorial Bento Grid for the 5 Verticals */}
      {loading && services.length === 0 ? (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={`h-56 bg-[#F6EAE1] animate-pulse border border-[#141210]/8 ${
                i < 2 ? 'md:col-span-3' : 'md:col-span-2'
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-5">
          {services.map((service, idx) => {
            const isPrimary = idx < 2;
            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between p-7 md:p-8 border border-[#141210]/12 bg-[#FFFBF8] hover:border-[#CD891D] transition-colors duration-200 ${
                  isPrimary ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-[13px] text-[#B5720C] tabular-nums">
                      {service.index}.
                    </span>
                    <span className="text-[12px] text-[#58524C] tabular-nums">
                      {service.activeCount} active
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[28px] md:text-[32px] leading-[1.15] tracking-[0.02em] text-[#141210] uppercase">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[14px] md:text-[15px] leading-[1.68] text-[#4C4640]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#141210]/10 flex items-center justify-between gap-4">
                  <div className="text-[12px] text-[#58524C] leading-relaxed">
                    {service.deliverables.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectVertical(service.title, service.sectionAnchor)}
                    aria-label={`Explore ${service.title}`}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141210] hover:text-[#B5720C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141210]"
                  >
                    View
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
