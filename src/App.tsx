/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowRight, GitCompareArrows, X } from 'lucide-react';
import {
  CaseStudy,
  FacadeName,
  HOUSE_PLANS,
  HousePlan,
  IMAGES,
  LhaTierDetail,
} from './data/plans';
import { ResilientImage } from './components/ResilientImage';
import {
  DEFAULT_FILTERS,
  PlanFilterState,
  PlanFinder,
} from './components/PlanFinder';
import { PlanDetailModal } from './components/PlanDetailModal';
import { CompareModal } from './components/CompareModal';
import { AdaptableLivingSection } from './components/AdaptableLivingSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { EnquiryPreload, EnquirySection } from './components/EnquirySection';

export default function App() {
  const [filters, setFilters] = useState<PlanFilterState>(DEFAULT_FILTERS);
  const [areaUnit, setAreaUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [selectedPlan, setSelectedPlan] = useState<HousePlan | null>(null);
  const [comparedIds, setComparedIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [enquiryPreload, setEnquiryPreload] = useState<EnquiryPreload | null>(null);

  const comparedPlans = useMemo(
    () =>
      comparedIds
        .map((id) => HOUSE_PLANS.find((p) => p.id === id))
        .filter((p): p is HousePlan => Boolean(p)),
    [comparedIds]
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleCompare = (planId: string) => {
    setComparedIds((prev) => {
      if (prev.includes(planId)) {
        return prev.filter((id) => id !== planId);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, planId];
    });
  };

  const handleEnquirePlan = (plan: HousePlan, facade: FacadeName) => {
    setSelectedPlan(null);
    setEnquiryPreload({
      planLabel: `${plan.name} (${plan.areaSqFt.toLocaleString()} sq ft / ${plan.areaSqM} m²)`,
      facade,
      adaptableFeatures:
        filters.selectedFeatures.length > 0
          ? filters.selectedFeatures
          : plan.adaptableStandard,
    });
    scrollToSection('enquire');
  };

  const handleApplyTierFilter = (tier: LhaTierDetail) => {
    setFilters({
      ...DEFAULT_FILTERS,
      minLhaTier: tier.filterTier,
      selectedFeatures: tier.requiredFeatures,
      sortBy: 'lha-desc',
    });
    scrollToSection('house-plans');
  };

  const handleStartSimilarBuild = (study: CaseStudy) => {
    setEnquiryPreload({
      planLabel: `${study.planBase} (inspired by ${study.location} Case Study)`,
      adaptableFeatures: ['step-free-entry', 'widened-corridors', 'hobless-showers'],
    });
    scrollToSection('enquire');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111827]">
      {/* Strictly 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0"
          >
            Micstar Homes
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#house-plans"
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              House Plans
            </a>
            <a
              href="#adaptable-living"
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Adaptable Living
            </a>
            <a
              href="#case-studies"
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Case Studies
            </a>
            <a
              href="#enquire"
              className="hover:text-[#111827] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Enquire
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('enquire')}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Specific Hero Section — 2-Column Architectural Split */}
        <section className="bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Editorial Proposition */}
              <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                <p className="text-xs font-medium text-[#0F5132]">
                  Master Builders & HIA Member · Gympie, Mary Valley & Cooloola Coast QLD
                </p>

                <h1 className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] font-semibold text-[#111827] leading-[1.08] tracking-tight text-balance">
                  Custom & Adaptable Homes Engineered for Queensland Blocks
                </h1>

                <p className="text-base text-[#4B5563] leading-relaxed max-w-xl">
                  Explore customizable single-storey, sloping-block, and Livable Housing Australia (LHA) & NDIS-aligned house plans built for lasting comfort across Gympie and the Cooloola region.
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('house-plans')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    Filter House Plans
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('adaptable-living')}
                    className="text-sm font-medium text-[#111827] hover:text-[#0F5132] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Adaptable Living Standards
                  </button>
                </div>
              </div>

              {/* Right Focal 16:9 Architectural Residence */}
              <div className="lg:col-span-7">
                <div className="h-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F3F4F6]">
                  <ResilientImage
                    src={IMAGES.hero}
                    alt="Custom Micstar Homes single-storey Queensland residence with spotted gum timber portico and flush step-free entry pathway"
                    fallbackTitle="Micstar Homes Custom Residence"
                    className="w-full h-full aspect-[16/9] lg:aspect-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#111827] tabular-nums">
                  100+ Plans
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                  Customizable layouts across 6 signature Queensland facades
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#0F5132] tabular-nums">
                  Silver – Platinum
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                  Livable Housing Australia & NDIS SDA aligned engineering
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#111827] tabular-nums">
                  12.5m – 22m+
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                  Town lots, sloping split-level blocks & rural acreage builds
                </p>
              </div>
              <div>
                <p className="font-mono text-xl sm:text-2xl font-semibold text-[#111827] tabular-nums">
                  100% Local
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                  Direct Master Builder consultation in Gympie & Cooloola Coast
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Feature: Interactive House Plan Filtering Tool */}
        <PlanFinder
          filters={filters}
          onChangeFilters={setFilters}
          areaUnit={areaUnit}
          onChangeAreaUnit={setAreaUnit}
          comparedIds={comparedIds}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setIsCompareOpen(true)}
          onInspectPlan={(plan) => setSelectedPlan(plan)}
        />

        {/* Strong Visibility Section: Adaptable Living & LHA Standards */}
        <AdaptableLivingSection onApplyTierFilter={handleApplyTierFilter} />

        {/* Detailed Proof: Gympie & Cooloola Regional Case Studies */}
        <CaseStudiesSection
          areaUnit={areaUnit}
          onStartSimilarBuild={handleStartSimilarBuild}
        />

        {/* Lead Capture & Local Site Assessment */}
        <EnquirySection
          preload={enquiryPreload}
          onClearPreload={() => setEnquiryPreload(null)}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#111827] text-[#D1D5DB] border-t border-[#1F2937]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#1F2937]">
            <div className="md:col-span-5 space-y-2.5">
              <p className="font-display text-lg font-semibold text-white">
                Micstar Homes
              </p>
              <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
                Master Builders & HIA Member delivering custom new homes, sloping-block split-levels, and LHA/NDIS Adaptable Living residences across Gympie and the Cooloola region.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <p className="font-medium text-white">Explore</p>
              <ul className="space-y-1.5 text-[#9CA3AF]">
                <li>
                  <a href="#house-plans" className="hover:text-white transition-colors">
                    Interactive House Plan Finder
                  </a>
                </li>
                <li>
                  <a href="#adaptable-living" className="hover:text-white transition-colors">
                    Adaptable Living (LHA & NDIS)
                  </a>
                </li>
                <li>
                  <a href="#case-studies" className="hover:text-white transition-colors">
                    Regional Build Case Studies
                  </a>
                </li>
                <li>
                  <a href="#enquire" className="hover:text-white transition-colors">
                    Site Assessment & Enquiries
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="font-medium text-white">Connect</p>
              <ul className="space-y-1.5 text-[#9CA3AF]">
                <li>
                  <a
                    href="https://micstarhomes.com.au/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    micstarhomes.com.au
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/micstarhomes/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram (@micstarhomes)
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/micstarhome/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook (Micstar Homes)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9CA3AF]">
            <p>© {new Date().getFullYear()} Micstar Homes · Gympie, Queensland</p>
            <p>All floorplan dimensions & LHA provisions are customizable prior to construction drawings.</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating Compare Tray (Only rendered when user selects plans to compare) */}
      {comparedPlans.length > 0 && !isCompareOpen && (
        <div className="fixed bottom-4 right-4 z-40 max-w-md bg-[#111827] text-white border border-[#374151] rounded-lg shadow-xl px-4 py-3 flex items-center gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">
              {comparedPlans.length}{' '}
              {comparedPlans.length === 1 ? 'plan' : 'plans'} ready to compare
            </p>
            <p className="text-[11px] text-[#9CA3AF] truncate">
              {comparedPlans.map((p) => p.name).join(' · ')}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCompareOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0F5132] hover:bg-[#146C43] text-white rounded transition-colors whitespace-nowrap"
            >
              <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
              Compare
            </button>
            <button
              type="button"
              onClick={() => setComparedIds([])}
              aria-label="Clear compared plans"
              className="p-1.5 text-[#9CA3AF] hover:text-white rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Detailed Plan Specification & Floorplan Modal */}
      <PlanDetailModal
        plan={selectedPlan}
        areaUnit={areaUnit}
        isCompared={selectedPlan ? comparedIds.includes(selectedPlan.id) : false}
        onToggleCompare={handleToggleCompare}
        onClose={() => setSelectedPlan(null)}
        onEnquirePlan={handleEnquirePlan}
      />

      {/* Side-by-Side Comparison Modal */}
      <CompareModal
        plans={comparedPlans}
        areaUnit={areaUnit}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onRemovePlan={handleToggleCompare}
        onInspectPlan={(plan) => setSelectedPlan(plan)}
        onEnquirePlan={handleEnquirePlan}
      />
    </div>
  );
}
