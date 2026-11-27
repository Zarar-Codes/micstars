import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { IMAGES, LHA_TIERS, LhaTierDetail } from '../data/plans';
import { ResilientImage } from './ResilientImage';

interface AdaptableLivingSectionProps {
  onApplyTierFilter: (tier: LhaTierDetail) => void;
}

export function AdaptableLivingSection({
  onApplyTierFilter,
}: AdaptableLivingSectionProps) {
  const [activeTierId, setActiveTierId] = useState<LhaTierDetail['id']>('gold');
  const activeTier =
    LHA_TIERS.find((t) => t.id === activeTierId) ?? LHA_TIERS[1];

  return (
    <section
      id="adaptable-living"
      aria-labelledby="adaptable-heading"
      className="py-16 sm:py-24 bg-white border-t border-[#E5E7EB]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Intro + Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs font-medium text-[#0F5132] mb-2">
                02. Adaptable Living · Livable Housing Australia & NDIS
              </p>
              <h2
                id="adaptable-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight text-balance"
              >
                Accessible Architecture That Never Looks Clinical
              </h2>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                Retrofitting a standard home after a mobility change or for ageing parents routinely costs over $45,000 in structural demolition. Micstar Homes engineers step-free thresholds, 1200mm hallways, hobless showers, and concealed grab-rail timber framing directly into the initial slab and frame — blending effortlessly into modern Queensland finishes.
              </p>
            </div>

            {/* Interactive LHA Tier Switcher */}
            <div className="space-y-5">
              <div
                className="grid grid-cols-3 gap-1 p-1 bg-[#F3F4F6] rounded-md"
                role="tablist"
                aria-label="Livable Housing Australia compliance levels"
              >
                {LHA_TIERS.map((tier) => {
                  const isSelected = tier.id === activeTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveTierId(tier.id)}
                      className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap truncate ${
                        isSelected
                          ? 'bg-white text-[#0F5132] shadow-xs'
                          : 'text-[#4B5563] hover:text-[#111827]'
                      }`}
                    >
                      {tier.id === 'silver'
                        ? 'LHA Silver'
                        : tier.id === 'gold'
                        ? 'LHA Gold'
                        : 'Platinum / NDIS'}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-5 sm:p-6 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#111827]">
                    {activeTier.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#374151] leading-relaxed">
                    {activeTier.description}
                  </p>
                </div>

                <dl className="divide-y divide-[#E5E7EB] text-sm">
                  {activeTier.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <dt className="text-[#4B5563] font-medium">
                        {spec.label}
                      </dt>
                      <dd className="font-mono text-xs sm:text-sm text-[#111827] tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-xs text-[#0F5132] font-medium flex items-start gap-2 pt-1">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{activeTier.retrofitSavingsNote}</span>
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onApplyTierFilter(activeTier)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    Filter Plans Meeting {activeTier.name}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Stretch Sunlit Interior Proof */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F3F4F6] min-h-[320px]">
              <ResilientImage
                src={IMAGES.interior}
                alt="Sunlit Australian open-plan kitchen and flush step-free alfresco sliding doors engineered for adaptable living"
                fallbackTitle="Adaptable Living Interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-[#E5E7EB]">
              <div>
                <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
                  ≤ 5mm
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Flush entry & alfresco sill transition
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
                  1200mm
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Standard Gold gallery corridor width
                </p>
              </div>
              <div>
                <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
                  1500mm
                </p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Platinum wheelchair turning diameter
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
