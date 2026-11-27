import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/plans';
import { ResilientImage } from './ResilientImage';

interface CaseStudiesSectionProps {
  areaUnit: 'sqft' | 'sqm';
  onStartSimilarBuild: (caseStudy: CaseStudy) => void;
}

export function CaseStudiesSection({
  areaUnit,
  onStartSimilarBuild,
}: CaseStudiesSectionProps) {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (!activeCase) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeCase]);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-[#E5E7EB]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#0F5132] mb-2">
            03. Built Evidence · Gympie & Cooloola Case Studies
          </p>
          <h2
            id="case-studies-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight text-balance"
          >
            Real Regional Builds, Site Constraints & Measurable Outcomes
          </h2>
          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            Every block across Gympie, Southside, and the Cooloola Coast brings distinct slope, soil, and lifestyle demands. Inspect how our custom floorplans solved real site challenges on time and on budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveCase(study)}
                className="block w-full aspect-[4/3] overflow-hidden bg-[#F3F4F6] text-left focus-visible:outline-2 focus-visible:outline-[#0F5132]"
              >
                <ResilientImage
                  src={study.image}
                  alt={study.imageAlt}
                  fallbackTitle={study.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </button>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B7280]">
                  <span className="font-medium text-[#0F5132]">{study.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.completionDuration}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-[#111827] leading-snug">
                  {study.title}
                </h3>

                {/* Quantified Outcome Row */}
                <div className="mt-4 py-3 border-y border-[#E5E7EB]">
                  <p className="font-mono text-sm font-semibold text-[#0F5132] tabular-nums">
                    {study.headlineMetric}
                  </p>
                  <p className="text-xs text-[#4B5563] mt-0.5">
                    {study.secondaryMetric} ·{' '}
                    {areaUnit === 'sqft'
                      ? `${study.floorAreaSqFt.toLocaleString()} sq ft`
                      : `${study.floorAreaSqM} m²`}
                  </p>
                </div>

                <p className="mt-4 text-sm text-[#4B5563] leading-relaxed flex-1">
                  {study.brief}
                </p>

                {/* Attributable Client Quote */}
                <blockquote className="mt-5 pt-4 border-t border-[#E5E7EB] text-xs text-[#374151] leading-relaxed">
                  “{study.clientQuote}”
                  <footer className="mt-2 font-medium text-[#111827]">
                    {study.clientName}{' '}
                    <span className="font-normal text-[#6B7280]">
                      — {study.clientContext}
                    </span>
                  </footer>
                </blockquote>

                <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
                  <button
                    type="button"
                    onClick={() => setActiveCase(study)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5132] hover:text-[#0A3A24] transition-colors whitespace-nowrap"
                  >
                    Read Full Case Study
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detailed Case Study Reader Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E7EB] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 bg-white border-b border-[#E5E7EB] px-6 py-5">
              <div>
                <p className="text-xs text-[#0F5132] font-medium">
                  {activeCase.location} · {activeCase.lhaCertification}
                </p>
                <h3
                  id="case-modal-title"
                  className="font-display text-2xl font-semibold text-[#111827] mt-0.5"
                >
                  {activeCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Close case study"
                className="p-2 text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="overflow-hidden rounded-lg border border-[#E5E7EB]">
                <ResilientImage
                  src={activeCase.image}
                  alt={activeCase.imageAlt}
                  fallbackTitle={activeCase.title}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-[#E5E7EB] text-sm">
                <div>
                  <p className="text-xs text-[#6B7280]">Base Plan</p>
                  <p className="font-medium text-[#111827] mt-0.5">{activeCase.planBase}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Floor Area</p>
                  <p className="font-mono font-medium text-[#111827] mt-0.5 tabular-nums">
                    {activeCase.floorAreaSqFt.toLocaleString()} sq ft ({activeCase.floorAreaSqM} m²)
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Build Timeline</p>
                  <p className="font-mono font-medium text-[#111827] mt-0.5 tabular-nums">
                    {activeCase.completionDuration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Key Outcome</p>
                  <p className="font-mono font-medium text-[#0F5132] mt-0.5 tabular-nums">
                    {activeCase.headlineMetric}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#111827] mb-2">
                    Site Constraints & Client Brief
                  </h4>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {activeCase.brief} {activeCase.siteChallenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-[#111827] mb-2">
                    Micstar Architectural Solution
                  </h4>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {activeCase.architecturalSolution}
                  </p>
                </div>
              </div>

              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-5">
                <h4 className="font-display text-base font-semibold text-[#111827] mb-3">
                  Adaptable Living Specifications Delivered
                </h4>
                <ul className="space-y-2">
                  {activeCase.adaptableFeaturesDelivered.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                      <Check className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#4B5563]">
                  Want a similar custom layout assessed for your block?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeCase;
                    setActiveCase(null);
                    onStartSimilarBuild(selected);
                  }}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap"
                >
                  Request Site Assessment for Similar Build
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
