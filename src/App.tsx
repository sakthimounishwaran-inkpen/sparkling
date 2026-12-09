import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { EditorialManifesto } from './components/EditorialManifesto';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { TalentRosterSection } from './components/TalentRosterSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { useRealtimeAgency } from './hooks/useRealtimeAgency';
import type { InquiryVertical, ProductionCategory, TalentProfile } from './types/agency';

export default function App() {
  const {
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
  } = useRealtimeAgency();

  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState<
    ProductionCategory | 'All'
  >('All');
  const [prefillVertical, setPrefillVertical] = useState<InquiryVertical>('Talent Management');
  const [prefillTalentId, setPrefillTalentId] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPortfolioFromNav = (category: string) => {
    setSelectedPortfolioCategory(category as ProductionCategory);
  };

  const handleSelectVerticalFromWhatWeDo = (verticalTitle: string, anchor: string) => {
    if (verticalTitle === 'Film Production') setSelectedPortfolioCategory('Film Production');
    else if (verticalTitle === 'Live Events & Launches') setSelectedPortfolioCategory('Live Event');
    else if (verticalTitle === 'Music Videos') setSelectedPortfolioCategory('Music Video');
    else if (verticalTitle === 'Brand Collaborations') {
      setSelectedPortfolioCategory('Brand Collaboration');
    }
    scrollToSection(anchor);
  };

  const handleInquireTalent = (talent: TalentProfile) => {
    setPrefillVertical('Talent Management');
    setPrefillTalentId(talent.id);
    scrollToSection('#contact');
  };

  const handleRequestBrief = (vertical: InquiryVertical) => {
    setPrefillVertical(vertical);
    setPrefillTalentId('');
    scrollToSection('#contact');
  };

  return (
    <div className="min-h-screen bg-[#FFF6F1] text-[#141210]">
      <Navbar onSelectPortfolioCategory={handleSelectPortfolioFromNav} />

      <main>
        <HeroSection />
        <EditorialManifesto />
        <WhatWeDoSection
          services={snapshot?.services ?? []}
          stats={snapshot?.stats ?? null}
          loading={loading}
          onSelectVertical={handleSelectVerticalFromWhatWeDo}
        />
        <TalentRosterSection
          talents={snapshot?.talents ?? []}
          loading={loading}
          error={error}
          connectionState={connectionState}
          lastSyncedAt={lastSyncedAt}
          shortlistingId={shortlistingId}
          onRefresh={refresh}
          onShortlist={shortlistTalent}
          onQueryTalents={queryTalents}
          onInquireTalent={handleInquireTalent}
        />
        <PortfolioSection
          productions={snapshot?.productions ?? []}
          recentActivity={snapshot?.recentActivity ?? []}
          selectedCategory={selectedPortfolioCategory}
          loading={loading}
          onCategoryChange={setSelectedPortfolioCategory}
          onQueryProductions={queryProductions}
          onRequestBrief={handleRequestBrief}
        />
        <ContactSection
          talents={snapshot?.talents ?? []}
          prefillVertical={prefillVertical}
          prefillTalentId={prefillTalentId}
          onSubmitInquiry={submitInquiry}
        />
      </main>

      <Footer />

      {/* Signature golden circular scroll-to-top button from Screenshots 2–6 */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-[#F4BC52] text-[#141210] shadow-md hover:bg-[#E7AB3B] transition-all duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141210] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5 stroke-[2]" />
      </button>
    </div>
  );
}
