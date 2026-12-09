export type TalentRole = 'Lead Actor' | 'Lead Actress' | 'Filmmaker' | 'Creative Talent';

export type AvailabilityStatus =
  | 'Available for Brand Deals'
  | 'On Set'
  | 'Pre-Production'
  | 'Select Appearances';

export interface TalentProfile {
  id: string;
  name: string;
  role: TalentRole;
  languages: string[];
  currentProject: string;
  availabilityStatus: AvailabilityStatus;
  notableWorks: string[];
  activeCampaigns: number;
  shortlistCount: number;
  spotlightNote: string;
  updatedAt: string;
}

export type ProductionCategory =
  | 'Film Production'
  | 'Live Event'
  | 'Music Video'
  | 'Brand Collaboration';

export type ProductionStatus = 'Released' | 'In Production' | 'Upcoming' | 'Live Campaign';

export interface ProductionItem {
  id: string;
  title: string;
  category: ProductionCategory;
  year: string;
  talentLead: string;
  partner: string;
  status: ProductionStatus;
  summary: string;
  reachMetric: string;
  updatedAt: string;
}

export interface ServiceVertical {
  id: string;
  index: string;
  title: string;
  sectionAnchor: string;
  headline: string;
  description: string;
  deliverables: string[];
  activeCount: number;
}

export interface ActivityEvent {
  id: string;
  type: 'shortlist' | 'inquiry' | 'release';
  label: string;
  detail: string;
  timestamp: string;
}

export interface AgencyStats {
  representedArtists: number;
  activeProductions: number;
  brandCampaigns: number;
  liveInquiriesToday: number;
}

export interface AgencySnapshot {
  talents: TalentProfile[];
  productions: ProductionItem[];
  services: ServiceVertical[];
  stats: AgencyStats;
  recentActivity: ActivityEvent[];
  serverTime: string;
}

export type InquiryVertical =
  | 'Talent Management'
  | 'Film Production'
  | 'Events'
  | 'Music Videos'
  | 'Brand Collaborations';

export interface InquiryPayload {
  name: string;
  email: string;
  organization: string;
  vertical: InquiryVertical;
  talentId?: string;
  message: string;
}

export interface InquiryReceipt {
  referenceId: string;
  vertical: InquiryVertical;
  talentName?: string;
  receivedAt: string;
}

export type WsServerMessage =
  | { type: 'snapshot:init'; payload: AgencySnapshot }
  | {
      type: 'talent:updated';
      payload: {
        talent: TalentProfile;
        stats: AgencyStats;
        activity: ActivityEvent;
      };
    }
  | {
      type: 'inquiry:activity';
      payload: {
        stats: AgencyStats;
        activity: ActivityEvent;
      };
    }
  | { type: 'pong'; serverTime: string };
