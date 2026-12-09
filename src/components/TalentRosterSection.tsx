import { useEffect, useMemo, useState } from 'react';
import { Bookmark, RefreshCw, Search } from 'lucide-react';
import type { ConnectionState } from '../hooks/useRealtimeAgency';
import type { TalentProfile } from '../types/agency';

const ROLE_FILTERS = ['All', 'Lead Actor', 'Lead Actress', 'Filmmaker'] as const;

interface TalentRosterSectionProps {
  talents: TalentProfile[];
  loading: boolean;
  error: string | null;
  connectionState: ConnectionState;
  lastSyncedAt: string | null;
  shortlistingId: string | null;
  onRefresh: () => Promise<void>;
  onShortlist: (talentId: string) => Promise<boolean>;
  onQueryTalents: (role: string, query: string) => Promise<TalentProfile[]>;
  onInquireTalent: (talent: TalentProfile) => void;
}

function formatSyncTime(iso: string | null): string {
  if (!iso) return 'Syncing';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Synced';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function TalentRosterSection({
  talents,
  loading,
  error,
  connectionState,
  lastSyncedAt,
  shortlistingId,
  onRefresh,
  onShortlist,
  onQueryTalents,
  onInquireTalent,
}: TalentRosterSectionProps) {
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [queriedTalents, setQueriedTalents] = useState<TalentProfile[]>([]);
  const [isFiltering, setIsFiltering] = useState<boolean>(false);
  const [filterError, setFilterError] = useState<string | null>(null);
  const [shortlistedIds, setShortlistedIds] = useState<Record<string, boolean>>({});
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const isDefaultView = selectedRole === 'All' && searchQuery.trim() === '';

  // Execute server-side filter queries only when role or search text changes
  useEffect(() => {
    if (isDefaultView) {
      setFilterError(null);
      setIsFiltering(false);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      setIsFiltering(true);
      setFilterError(null);
      try {
        const results = await onQueryTalents(selectedRole, searchQuery);
        if (!cancelled) {
          setQueriedTalents(results);
        }
      } catch (err) {
        if (!cancelled) {
          setFilterError(err instanceof Error ? err.message : 'Unable to query live roster.');
        }
      } finally {
        if (!cancelled) {
          setIsFiltering(false);
        }
      }
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isDefaultView, selectedRole, searchQuery, onQueryTalents]);

  // Keep filtered list synchronized with live WebSocket updates without re-fetching
  const filteredTalents = useMemo(() => {
    if (isDefaultView) return talents;
    const talentMap = new Map(talents.map((t) => [t.id, t]));
    return queriedTalents.map((item) => talentMap.get(item.id) ?? item);
  }, [isDefaultView, talents, queriedTalents]);

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleShortlistClick = async (talentId: string) => {
    const ok = await onShortlist(talentId);
    if (ok) {
      setShortlistedIds((prev) => ({ ...prev, [talentId]: true }));
    }
  };

  const connectionLabel =
    connectionState === 'live'
      ? 'Live WebSocket connected'
      : connectionState === 'reconnecting'
        ? 'Reconnecting to server'
        : connectionState === 'connecting'
          ? 'Connecting to live roster'
          : 'Manual refresh mode';

  return (
    <section
      id="talent"
      className="bg-[#FAF0E8] border-y border-[#141210]/10 py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-[1220px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <h2 className="font-display text-[36px] md:text-[48px] tracking-[0.03em] text-[#141210] uppercase">
              TALENT ROSTER
            </h2>
            <p className="mt-3 text-[15px] md:text-[16px] leading-[1.7] text-[#4C4640]">
              Explore our represented actors, actresses, and filmmakers. Availability, active
              campaigns, and shortlist interest update in real time from our Chennai &amp; Mumbai
              booking desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#58524C]">
            <span className="inline-flex items-center gap-2">
              {connectionState === 'live' && (
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#2E7D32] shrink-0"
                />
              )}
              <span>{connectionLabel}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[12px] tabular-nums">
              Synced {formatSyncTime(lastSyncedAt)}
            </span>
            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#141210] border border-[#141210]/20 hover:border-[#141210] bg-[#FFF6F1] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Interactive filter bar & real-time search */}
        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#141210]/12">
          <div
            role="tablist"
            aria-label="Filter talent by role"
            className="flex flex-wrap items-center gap-1.5"
          >
            {ROLE_FILTERS.map((role) => {
              const active = selectedRole === role;
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRole(role)}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141210] ${
                    active
                      ? 'bg-[#141210] text-[#FFF6F1]'
                      : 'bg-transparent text-[#4C4640] hover:bg-[#141210]/8 hover:text-[#141210]'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-[320px]">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#58524C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search artist, language, or film..."
              aria-label="Search talent roster"
              className="w-full pl-10 pr-4 py-2.5 text-[14px] bg-[#FFF6F1] border border-[#141210]/20 text-[#141210] placeholder:text-[#7A726A] focus:outline-none focus:border-[#CD891D] transition-colors"
            />
          </div>
        </div>

        {/* Error state */}
        {(error || filterError) && (
          <div
            role="alert"
            className="mt-8 p-5 border border-[#A63A2B]/30 bg-[#FFF6F1] text-[#8E2A1C] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p className="text-[14px]">{filterError ?? error}</p>
            <button
              type="button"
              onClick={handleManualRefresh}
              className="px-4 py-2 text-[13px] font-medium bg-[#141210] text-[#FFF6F1] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* Loading skeleton */}
        {(loading && talents.length === 0) || isFiltering ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 bg-[#FFF6F1] border border-[#141210]/10 animate-pulse p-6"
              />
            ))}
          </div>
        ) : filteredTalents.length === 0 ? (
          <div className="mt-10 py-14 text-center border border-[#141210]/12 bg-[#FFF6F1]">
            <p className="font-display text-2xl text-[#141210] uppercase">No Matching Artists</p>
            <p className="mt-2 text-[14px] text-[#58524C]">
              Try clearing your search term or switching back to all roles.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedRole('All');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-[13px] font-medium bg-[#141210] text-[#FFF6F1] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTalents.map((talent) => {
              const isBusy = shortlistingId === talent.id;
              const wasShortlisted = Boolean(shortlistedIds[talent.id]);
              return (
                <article
                  key={talent.id}
                  className="flex flex-col justify-between bg-[#FFF6F1] border border-[#141210]/12 hover:border-[#CD891D] transition-colors duration-200 p-6 md:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-[26px] leading-[1.1] tracking-[0.02em] text-[#141210] uppercase">
                        {talent.name}
                      </h3>
                      <span className="font-mono text-[12px] text-[#B5720C] tabular-nums whitespace-nowrap shrink-0 pt-1">
                        {talent.shortlistCount} briefs
                      </span>
                    </div>

                    {/* Clean unboxed metadata (Zero-Pill Discipline) */}
                    <p className="mt-2 text-[12px] text-[#58524C] leading-relaxed">
                      <span>{talent.role}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{talent.languages.join(', ')}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="font-medium text-[#141210]">
                        {talent.availabilityStatus}
                      </span>
                    </p>

                    <p className="mt-4 text-[14px] leading-[1.65] text-[#4C4640]">
                      {talent.spotlightNote}
                    </p>

                    <dl className="mt-5 pt-4 border-t border-[#141210]/10 space-y-2 text-[13px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#6E665F] shrink-0">Current Slate</dt>
                        <dd className="text-[#141210] font-medium text-right truncate">
                          {talent.currentProject}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#6E665F] shrink-0">Selected Works</dt>
                        <dd className="text-[#4C4640] text-right truncate">
                          {talent.notableWorks.join(', ')}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#6E665F] shrink-0">Active Campaigns</dt>
                        <dd className="text-[#141210] font-mono text-[12px] tabular-nums text-right">
                          {talent.activeCampaigns}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#141210]/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleShortlistClick(talent.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#141210] ${
                        wasShortlisted
                          ? 'border-[#CD891D] bg-[#CD891D]/12 text-[#141210]'
                          : 'border-[#141210]/20 text-[#141210] hover:border-[#141210]'
                      }`}
                    >
                      <Bookmark
                        className={`w-3.5 h-3.5 ${wasShortlisted ? 'fill-[#CD891D] text-[#CD891D]' : ''}`}
                      />
                      {isBusy ? 'Saving...' : wasShortlisted ? 'Shortlisted' : 'Shortlist'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onInquireTalent(talent)}
                      className="px-4 py-2 text-[13px] font-medium bg-[#141210] text-[#FFF6F1] hover:bg-[#2B2724] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141210]"
                    >
                      Book Talent
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
