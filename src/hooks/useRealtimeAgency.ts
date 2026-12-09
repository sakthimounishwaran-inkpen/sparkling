import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  ActivityEvent,
  AgencySnapshot,
  InquiryPayload,
  InquiryReceipt,
  ProductionCategory,
  ProductionItem,
  TalentProfile,
  WsServerMessage,
} from '../types/agency';

export type ConnectionState = 'connecting' | 'live' | 'reconnecting' | 'offline';

export interface UseRealtimeAgencyResult {
  snapshot: AgencySnapshot | null;
  loading: boolean;
  error: string | null;
  connectionState: ConnectionState;
  lastSyncedAt: string | null;
  shortlistingId: string | null;
  refresh: () => Promise<void>;
  shortlistTalent: (talentId: string) => Promise<boolean>;
  submitInquiry: (payload: InquiryPayload) => Promise<InquiryReceipt>;
  queryTalents: (role: string, query: string) => Promise<TalentProfile[]>;
  queryProductions: (category: ProductionCategory | 'All') => Promise<ProductionItem[]>;
}

function mergeActivity(existing: ActivityEvent[], incoming: ActivityEvent): ActivityEvent[] {
  if (existing.some((item) => item.id === incoming.id)) {
    return existing;
  }
  return [incoming, ...existing].slice(0, 8);
}

export function useRealtimeAgency(): UseRealtimeAgencyResult {
  const [snapshot, setSnapshot] = useState<AgencySnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>('connecting');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [shortlistingId, setShortlistingId] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<number | null>(null);
  const reconnectAttemptsRef = useRef<number>(0);
  const mountedRef = useRef<boolean>(true);
  const initialFetchAbortRef = useRef<AbortController | null>(null);

  const fetchSnapshot = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await fetch('/api/agency', { cache: 'no-store', signal });
      if (!response.ok) {
        throw new Error(`Unable to fetch agency roster (${response.status})`);
      }
      const data = (await response.json()) as AgencySnapshot;
      if (!mountedRef.current) return;
      setSnapshot(data);
      setLastSyncedAt(data.serverTime);
      setError(null);
      setLoading(false);
    } catch (err) {
      if (!mountedRef.current || (err instanceof DOMException && err.name === 'AbortError')) return;
      setError(err instanceof Error ? err.message : 'Unable to reach live server.');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const controller = new AbortController();
    initialFetchAbortRef.current = controller;
    void fetchSnapshot(controller.signal);

    const connectWebSocket = () => {
      if (!mountedRef.current) return;
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;

      try {
        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!mountedRef.current) {
            ws.close();
            return;
          }
          reconnectAttemptsRef.current = 0;
          setConnectionState('live');
        };

        ws.onmessage = (event) => {
          if (!mountedRef.current) return;
          try {
            const msg = JSON.parse(String(event.data)) as WsServerMessage;
            if (msg.type === 'snapshot:init') {
              initialFetchAbortRef.current?.abort();
              setSnapshot(msg.payload);
              setLastSyncedAt(msg.payload.serverTime);
              setLoading(false);
              setError(null);
            } else if (msg.type === 'talent:updated') {
              const { talent, stats, activity } = msg.payload;
              setSnapshot((prev) => {
                if (!prev) return prev;
                return {
                  ...prev,
                  talents: prev.talents.map((item) => (item.id === talent.id ? talent : item)),
                  stats,
                  recentActivity: mergeActivity(prev.recentActivity, activity),
                  serverTime: activity.timestamp,
                };
              });
              setLastSyncedAt(activity.timestamp);
            } else if (msg.type === 'inquiry:activity') {
              const { stats, activity } = msg.payload;
              setSnapshot((prev) => {
                if (!prev) return prev;
                return {
                  ...prev,
                  stats,
                  recentActivity: mergeActivity(prev.recentActivity, activity),
                  serverTime: activity.timestamp,
                };
              });
              setLastSyncedAt(activity.timestamp);
            } else if (msg.type === 'pong') {
              setLastSyncedAt(msg.serverTime);
            }
          } catch {
            // Ignore malformed socket frames
          }
        };

        ws.onclose = () => {
          if (!mountedRef.current) return;
          setConnectionState('reconnecting');
          const delay = Math.min(1000 * 2 ** reconnectAttemptsRef.current, 10_000);
          reconnectAttemptsRef.current += 1;
          reconnectTimerRef.current = window.setTimeout(connectWebSocket, delay);
        };

        ws.onerror = () => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.close();
          }
        };
      } catch {
        setConnectionState('offline');
      }
    };

    connectWebSocket();

    return () => {
      mountedRef.current = false;
      initialFetchAbortRef.current?.abort();
      if (reconnectTimerRef.current !== null) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      const ws = wsRef.current;
      if (ws) {
        ws.onclose = null;
        ws.onerror = null;
        ws.onmessage = null;
        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      }
    };
  }, [fetchSnapshot]);

  const shortlistTalent = useCallback(async (talentId: string): Promise<boolean> => {
    setShortlistingId(talentId);
    // Optimistic count bump
    setSnapshot((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        talents: prev.talents.map((t) =>
          t.id === talentId ? { ...t, shortlistCount: t.shortlistCount + 1 } : t
        ),
      };
    });

    try {
      const response = await fetch(`/api/talents/${encodeURIComponent(talentId)}/interest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) {
        throw new Error('Failed to record shortlist interest');
      }
      const data = (await response.json()) as {
        talent: TalentProfile;
        stats: AgencySnapshot['stats'];
        activity: ActivityEvent;
      };
      if (mountedRef.current) {
        setSnapshot((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            talents: prev.talents.map((t) => (t.id === data.talent.id ? data.talent : t)),
            stats: data.stats,
            recentActivity: mergeActivity(prev.recentActivity, data.activity),
            serverTime: data.activity.timestamp,
          };
        });
        setLastSyncedAt(data.activity.timestamp);
      }
      return true;
    } catch {
      // Rollback by fetching authoritative state
      void fetchSnapshot();
      return false;
    } finally {
      if (mountedRef.current) {
        setShortlistingId(null);
      }
    }
  }, [fetchSnapshot]);

  const submitInquiry = useCallback(async (payload: InquiryPayload): Promise<InquiryReceipt> => {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as InquiryReceipt & { error?: string };
    if (!response.ok) {
      throw new Error(data.error ?? 'Could not submit inquiry. Please check your details.');
    }
    return data;
  }, []);

  const queryTalents = useCallback(async (role: string, query: string): Promise<TalentProfile[]> => {
    const params = new URLSearchParams();
    if (role && role !== 'All') params.set('role', role);
    if (query.trim()) params.set('q', query.trim());
    const response = await fetch(`/api/talents?${params.toString()}`, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error('Failed to filter live roster');
    }
    const data = (await response.json()) as { talents: TalentProfile[]; serverTime: string };
    if (mountedRef.current) {
      setLastSyncedAt(data.serverTime);
    }
    return data.talents;
  }, []);

  const queryProductions = useCallback(
    async (category: ProductionCategory | 'All'): Promise<ProductionItem[]> => {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      const response = await fetch(`/api/productions?${params.toString()}`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Failed to load live productions');
      }
      const data = (await response.json()) as { productions: ProductionItem[]; serverTime: string };
      if (mountedRef.current) {
        setLastSyncedAt(data.serverTime);
      }
      return data.productions;
    },
    []
  );

  const refresh = useCallback(() => fetchSnapshot(), [fetchSnapshot]);

  return {
    snapshot,
    loading,
    error,
    connectionState,
    lastSyncedAt,
    shortlistingId,
    refresh,
    shortlistTalent,
    submitInquiry,
    queryTalents,
    queryProductions,
  };
}
