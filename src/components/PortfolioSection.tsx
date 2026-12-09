import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type {
  ActivityEvent,
  InquiryVertical,
  ProductionCategory,
  ProductionItem,
} from '../types/agency';

const CATEGORIES: Array<ProductionCategory | 'All'> = [
  'All',
  'Film Production',
  'Live Event',
  'Music Video',
  'Brand Collaboration',
];

interface PortfolioSectionProps {
  productions: ProductionItem[];
  recentActivity: ActivityEvent[];
  selectedCategory: ProductionCategory | 'All';
  loading: boolean;
  onCategoryChange: (category: ProductionCategory | 'All') => void;
  onQueryProductions: (category: ProductionCategory | 'All') => Promise<ProductionItem[]>;
  onRequestBrief: (vertical: InquiryVertical) => void;
}

function mapCategoryToVertical(category: ProductionCategory): InquiryVertical {
  switch (category) {
    case 'Film Production':
      return 'Film Production';
    case 'Live Event':
      return 'Events';
    case 'Music Video':
      return 'Music Videos';
    case 'Brand Collaboration':
      return 'Brand Collaborations';
  }
}

function formatEventTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function PortfolioSection({
  productions,
  recentActivity,
  selectedCategory,
  loading,
  onCategoryChange,
  onQueryProductions,
  onRequestBrief,
}: PortfolioSectionProps) {
  const [queriedItems, setQueriedItems] = useState<ProductionItem[]>([]);
  const [isQuerying, setIsQuerying] = useState<boolean>(false);
  const productionsRef = useRef(productions);
  productionsRef.current = productions;

  useEffect(() => {
    if (selectedCategory === 'All') {
      setIsQuerying(false);
      return;
    }

    let cancelled = false;
    setIsQuerying(true);
    void onQueryProductions(selectedCategory)
      .then((res) => {
        if (!cancelled) setQueriedItems(res);
      })
      .catch(() => {
        if (!cancelled) {
          setQueriedItems(productionsRef.current.filter((p) => p.category === selectedCategory));
        }
      })
      .finally(() => {
        if (!cancelled) setIsQuerying(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, onQueryProductions]);

  const items = useMemo(() => {
    if (selectedCategory === 'All') return productions;
    const prodMap = new Map(productions.map((p) => [p.id, p]));
    return queriedItems.map((item) => prodMap.get(item.id) ?? item);
  }, [selectedCategory, productions, queriedItems]);

  return (
    <section
      id="production"
      className="bg-[#FFF6F1] text-[#141210] py-20 md:py-28 scroll-mt-20"
    >
      {/* Semantic anchor hooks for nav items */}
      <span id="events" className="block -mt-20 pt-20 pointer-events-none" aria-hidden="true" />
      <span id="music-videos" className="block -mt-20 pt-20 pointer-events-none" aria-hidden="true" />
      <span
        id="brand-collaborations"
        className="block -mt-20 pt-20 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1220px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <h2 className="font-display text-[36px] md:text-[48px] tracking-[0.03em] text-[#141210] uppercase">
              PRODUCTION, EVENTS &amp; COLLABORATIONS
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-[1.7] text-[#4C4640]">
              From theatrical features and stadium launches to viral independent music videos and
              national brand endorsements—fetched live from our active slate.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter productions and collaborations"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141210] ${
                    active
                      ? 'bg-[#141210] text-[#FFF6F1]'
                      : 'bg-transparent text-[#4C4640] hover:bg-[#141210]/8 hover:text-[#141210]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main live productions grid */}
          <div className="lg:col-span-8">
            {(loading && productions.length === 0) || isQuerying ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-56 bg-[#F6EAE1] border border-[#141210]/10 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between p-6 md:p-7 border border-[#141210]/12 bg-[#FFFBF8] hover:border-[#CD891D] transition-colors duration-200"
                  >
                    <div>
                      <p className="text-[12px] text-[#58524C]">
                        <span className="font-medium text-[#B5720C]">{item.category}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span className="font-mono tabular-nums">{item.year}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        <span>{item.status}</span>
                      </p>

                      <h3 className="mt-2.5 font-display text-[26px] leading-[1.15] tracking-[0.02em] text-[#141210] uppercase">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-[14px] leading-[1.65] text-[#4C4640]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#141210]/10 space-y-2.5">
                      <div className="flex items-center justify-between gap-3 text-[13px]">
                        <span className="text-[#6E665F]">Lead &amp; Partner</span>
                        <span className="text-[#141210] font-medium text-right truncate">
                          {item.talentLead} / {item.partner}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <span className="font-mono text-[12px] text-[#141210] tabular-nums">
                          {item.reachMetric}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRequestBrief(mapCategoryToVertical(item.category))}
                          className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141210] hover:text-[#B5720C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Partner on similar
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Real-Time Agency Desk Feed */}
          <aside className="lg:col-span-4 border border-[#141210]/12 bg-[#FAF0E8] p-6 md:p-7">
            <h3 className="font-display text-[24px] tracking-[0.03em] text-[#141210] uppercase">
              LIVE DESK UPDATES
            </h3>
            <p className="mt-1.5 text-[13px] text-[#58524C]">
              Real-time shortlist actions, production milestones, and partner briefs streamed via
              WebSocket.
            </p>

            <ol className="mt-6 divide-y divide-[#141210]/10">
              {recentActivity.length === 0 ? (
                <li className="py-4 text-[13px] text-[#58524C]">Waiting for live desk updates...</li>
              ) : (
                recentActivity.map((event) => (
                  <li key={event.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[13px] font-semibold text-[#141210]">{event.label}</span>
                      <span className="font-mono text-[11px] text-[#6E665F] tabular-nums shrink-0">
                        {formatEventTime(event.timestamp)}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.55] text-[#4C4640]">{event.detail}</p>
                  </li>
                ))
              )}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
