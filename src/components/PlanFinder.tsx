import { useMemo } from 'react';
import {
  Search,
  RotateCcw,
  Check,
  SlidersHorizontal,
  ArrowUpRight,
  GitCompareArrows,
  X,
} from 'lucide-react';
import {
  ADAPTABLE_FEATURES,
  AdaptableFeatureId,
  HOUSE_PLANS,
  HousePlan,
  LhaTier,
  StoreyType,
  formatArea,
  getLhaRank,
} from '../data/plans';
import { ResilientImage } from './ResilientImage';

export interface PlanFilterState {
  search: string;
  minSqFt: number;
  maxSqFt: number;
  bedrooms: number | 'any';
  storeys: StoreyType | 'any';
  maxLotWidthM: number | 'any';
  minLhaTier: LhaTier | 'any';
  selectedFeatures: AdaptableFeatureId[];
  includeOptionalFeatures: boolean;
  slopingOnly: boolean;
  sortBy: 'recommended' | 'area-asc' | 'area-desc' | 'beds-desc' | 'lha-desc';
}

export const DEFAULT_FILTERS: PlanFilterState = {
  search: '',
  minSqFt: 1500,
  maxSqFt: 3800,
  bedrooms: 'any',
  storeys: 'any',
  maxLotWidthM: 'any',
  minLhaTier: 'any',
  selectedFeatures: [],
  includeOptionalFeatures: false,
  slopingOnly: false,
  sortBy: 'recommended',
};

interface PlanFinderProps {
  filters: PlanFilterState;
  onChangeFilters: (next: PlanFilterState) => void;
  areaUnit: 'sqft' | 'sqm';
  onChangeAreaUnit: (unit: 'sqft' | 'sqm') => void;
  comparedIds: string[];
  onToggleCompare: (planId: string) => void;
  onOpenCompare: () => void;
  onInspectPlan: (plan: HousePlan) => void;
}

const MIN_BOUND_SQFT = 1500;
const MAX_BOUND_SQFT = 3800;

export function PlanFinder({
  filters,
  onChangeFilters,
  areaUnit,
  onChangeAreaUnit,
  comparedIds,
  onToggleCompare,
  onOpenCompare,
  onInspectPlan,
}: PlanFinderProps) {
  const update = (patch: Partial<PlanFilterState>) => {
    onChangeFilters({ ...filters, ...patch });
  };

  const toggleFeature = (featureId: AdaptableFeatureId) => {
    const exists = filters.selectedFeatures.includes(featureId);
    const nextFeatures = exists
      ? filters.selectedFeatures.filter((id) => id !== featureId)
      : [...filters.selectedFeatures, featureId];
    update({ selectedFeatures: nextFeatures });
  };

  const applyQuickScenario = (scenario: 'ndis' | 'dual' | 'sloping' | 'compact') => {
    if (scenario === 'ndis') {
      onChangeFilters({
        ...DEFAULT_FILTERS,
        minLhaTier: 'LHA Platinum / NDIS',
        selectedFeatures: ['step-free-entry', 'hobless-showers', 'wheelchair-turning'],
      });
    } else if (scenario === 'dual') {
      onChangeFilters({
        ...DEFAULT_FILTERS,
        selectedFeatures: ['dual-living-wing', 'ground-accessible-suite'],
      });
    } else if (scenario === 'sloping') {
      onChangeFilters({
        ...DEFAULT_FILTERS,
        slopingOnly: true,
        selectedFeatures: ['step-free-entry', 'adaptable-stairway'],
      });
    } else if (scenario === 'compact') {
      onChangeFilters({
        ...DEFAULT_FILTERS,
        maxLotWidthM: 14,
        selectedFeatures: ['step-free-entry', 'hobless-showers'],
      });
    }
  };

  const filteredPlans = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    const matches = HOUSE_PLANS.filter((plan) => {
      if (q) {
        const haystack = [
          plan.name,
          plan.series,
          plan.defaultFacade,
          ...plan.availableFacades,
          plan.summary,
          ...plan.highlights,
          plan.lhaTier,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (plan.areaSqFt < filters.minSqFt || plan.areaSqFt > filters.maxSqFt) {
        return false;
      }

      if (filters.bedrooms !== 'any') {
        if (filters.bedrooms === 5) {
          if (plan.bedrooms < 5) return false;
        } else if (plan.bedrooms !== filters.bedrooms) {
          return false;
        }
      }

      if (filters.storeys !== 'any' && plan.storeys !== filters.storeys) {
        return false;
      }

      if (
        filters.maxLotWidthM !== 'any' &&
        plan.minLotWidthM > filters.maxLotWidthM
      ) {
        return false;
      }

      if (filters.slopingOnly && !plan.slopingBlockReady) {
        return false;
      }

      if (filters.minLhaTier !== 'any') {
        if (getLhaRank(plan.lhaTier) < getLhaRank(filters.minLhaTier)) {
          return false;
        }
      }

      if (filters.selectedFeatures.length > 0) {
        const available = filters.includeOptionalFeatures
          ? [...plan.adaptableStandard, ...plan.adaptableOptional]
          : plan.adaptableStandard;
        const meetsAll = filters.selectedFeatures.every((req) =>
          available.includes(req)
        );
        if (!meetsAll) return false;
      }

      return true;
    });

    const sorted = [...matches];
    if (filters.sortBy === 'area-asc') {
      sorted.sort((a, b) => a.areaSqFt - b.areaSqFt);
    } else if (filters.sortBy === 'area-desc') {
      sorted.sort((a, b) => b.areaSqFt - a.areaSqFt);
    } else if (filters.sortBy === 'beds-desc') {
      sorted.sort((a, b) => b.bedrooms - a.bedrooms || b.areaSqFt - a.areaSqFt);
    } else if (filters.sortBy === 'lha-desc') {
      sorted.sort(
        (a, b) =>
          getLhaRank(b.lhaTier) - getLhaRank(a.lhaTier) ||
          b.adaptableStandard.length - a.adaptableStandard.length
      );
    }
    return sorted;
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.search.trim()) count++;
    if (filters.minSqFt > MIN_BOUND_SQFT || filters.maxSqFt < MAX_BOUND_SQFT) count++;
    if (filters.bedrooms !== 'any') count++;
    if (filters.storeys !== 'any') count++;
    if (filters.maxLotWidthM !== 'any') count++;
    if (filters.minLhaTier !== 'any') count++;
    if (filters.slopingOnly) count++;
    count += filters.selectedFeatures.length;
    return count;
  }, [filters]);

  // Compute live feature counts given other active filters (excluding the feature itself)
  const featureMatchCounts = useMemo(() => {
    const counts: Record<AdaptableFeatureId, number> = {
      'step-free-entry': 0,
      'widened-corridors': 0,
      'hobless-showers': 0,
      'reinforced-walls': 0,
      'ground-accessible-suite': 0,
      'wheelchair-turning': 0,
      'adaptable-stairway': 0,
      'dual-living-wing': 0,
    };
    for (const plan of HOUSE_PLANS) {
      const pool = filters.includeOptionalFeatures
        ? [...plan.adaptableStandard, ...plan.adaptableOptional]
        : plan.adaptableStandard;
      for (const f of ADAPTABLE_FEATURES) {
        if (pool.includes(f.id)) {
          counts[f.id] += 1;
        }
      }
    }
    return counts;
  }, [filters.includeOptionalFeatures]);

  const minPercent =
    ((filters.minSqFt - MIN_BOUND_SQFT) / (MAX_BOUND_SQFT - MIN_BOUND_SQFT)) * 100;
  const maxPercent =
    ((filters.maxSqFt - MIN_BOUND_SQFT) / (MAX_BOUND_SQFT - MIN_BOUND_SQFT)) * 100;

  const minDisplayArea =
    areaUnit === 'sqft'
      ? `${filters.minSqFt.toLocaleString()} sq ft`
      : `${Math.round(filters.minSqFt / 10.7639)} m²`;
  const maxDisplayArea =
    areaUnit === 'sqft'
      ? `${filters.maxSqFt.toLocaleString()} sq ft`
      : `${Math.round(filters.maxSqFt / 10.7639)} m²`;

  return (
    <section
      id="house-plans"
      aria-labelledby="plan-finder-heading"
      className="py-16 sm:py-24 bg-[#FAFAFA] border-t border-[#E5E7EB]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading & Unit Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0F5132] mb-2">
              01. Interactive Plan Discovery
            </p>
            <h2
              id="plan-finder-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight text-balance"
            >
              Filter House Plans by Floor Area, Bedrooms & Adaptable Living
            </h2>
            <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
              Every Micstar Homes design can be mirrored, extended, or tailored to your exact Gympie or Cooloola lot width. Filter below to inspect clearances and floorplans in real time.
            </p>
          </div>

          {/* Square Footage vs Metric Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-[#6B7280] whitespace-nowrap">
              Area Units:
            </span>
            <div
              className="inline-flex items-center p-1 bg-[#EAECEF] rounded-md"
              role="group"
              aria-label="Floor area measurement unit"
            >
              <button
                type="button"
                onClick={() => onChangeAreaUnit('sqft')}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                  areaUnit === 'sqft'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                sq ft
              </button>
              <button
                type="button"
                onClick={() => onChangeAreaUnit('sqm')}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                  areaUnit === 'sqm'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#111827]'
                }`}
              >
                m² (Metric)
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Filter Workbench */}
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-5 sm:p-7 space-y-6">
          {/* Row 1: Search + Quick Scenario Presets */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E5E7EB]">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => update({ search: e.target.value })}
                placeholder="Search plan, facade (Sirocco, Gregale), or feature..."
                aria-label="Search house plans by name, facade, or keyword"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FAFAFA] border border-[#D1D5DB] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:border-[#0F5132] focus:bg-white transition-colors"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => update({ search: '' })}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#111827]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#6B7280] mr-1">Quick Presets:</span>
              <button
                type="button"
                onClick={() => applyQuickScenario('ndis')}
                className="px-3 py-1.5 text-xs font-medium text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                NDIS / Wheelchair Ready
              </button>
              <button
                type="button"
                onClick={() => applyQuickScenario('dual')}
                className="px-3 py-1.5 text-xs font-medium text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Multi-Gen Dual Living
              </button>
              <button
                type="button"
                onClick={() => applyQuickScenario('sloping')}
                className="px-3 py-1.5 text-xs font-medium text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Sloping Block Split-Level
              </button>
              <button
                type="button"
                onClick={() => applyQuickScenario('compact')}
                className="px-3 py-1.5 text-xs font-medium text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Compact ≤ 14m Lot
              </button>
            </div>
          </div>

          {/* Row 2: Core Architectural Criteria (Square Footage, Bedrooms, Storeys, Lot Width, LHA Tier) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
            {/* Square Footage Dual Range Slider */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#111827]">
                  Floor Area ({areaUnit === 'sqft' ? 'Square Footage' : 'Square Metres'})
                </label>
                <span className="font-mono text-xs font-medium text-[#0F5132] tabular-nums">
                  {minDisplayArea} – {maxDisplayArea}
                </span>
              </div>

              <div className="relative h-9 flex items-center">
                <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full relative">
                  <div
                    className="absolute h-1.5 bg-[#0F5132] rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      right: `${100 - maxPercent}%`,
                    }}
                  />
                </div>
                <input
                  type="range"
                  min={MIN_BOUND_SQFT}
                  max={MAX_BOUND_SQFT}
                  step={50}
                  value={filters.minSqFt}
                  aria-label="Minimum floor area"
                  onChange={(e) => {
                    const nextMin = Math.min(
                      Number(e.target.value),
                      filters.maxSqFt - 150
                    );
                    update({ minSqFt: nextMin });
                  }}
                  className="arch-range absolute inset-0 w-full h-full z-10"
                />
                <input
                  type="range"
                  min={MIN_BOUND_SQFT}
                  max={MAX_BOUND_SQFT}
                  step={50}
                  value={filters.maxSqFt}
                  aria-label="Maximum floor area"
                  onChange={(e) => {
                    const nextMax = Math.max(
                      Number(e.target.value),
                      filters.minSqFt + 150
                    );
                    update({ maxSqFt: nextMax });
                  }}
                  className="arch-range absolute inset-0 w-full h-full z-20"
                />
              </div>

              <div className="flex justify-between font-mono text-[11px] text-[#6B7280] tabular-nums">
                <span>{areaUnit === 'sqft' ? '1,500 sq ft' : '140 m²'}</span>
                <span>{areaUnit === 'sqft' ? '2,650 sq ft' : '246 m²'}</span>
                <span>{areaUnit === 'sqft' ? '3,800 sq ft' : '353 m²'}</span>
              </div>
            </div>

            {/* Bedrooms Segmented Control */}
            <div className="lg:col-span-3 space-y-2.5">
              <label className="block text-xs font-semibold text-[#111827]">
                Bedrooms
              </label>
              <div
                className="grid grid-cols-5 gap-1 p-1 bg-[#F3F4F6] rounded-md"
                role="group"
                aria-label="Number of bedrooms"
              >
                {(['any', 2, 3, 4, 5] as const).map((bed) => {
                  const active = filters.bedrooms === bed;
                  return (
                    <button
                      key={String(bed)}
                      type="button"
                      onClick={() => update({ bedrooms: bed })}
                      className={`py-2 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#0F5132] text-white shadow-xs'
                          : 'text-[#374151] hover:text-[#111827] hover:bg-white/60'
                      }`}
                    >
                      {bed === 'any' ? 'Any' : bed === 5 ? '5+' : `${bed}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Storeys Select */}
            <div className="lg:col-span-2 space-y-2.5">
              <label
                htmlFor="filter-storeys"
                className="block text-xs font-semibold text-[#111827]"
              >
                Storeys
              </label>
              <select
                id="filter-storeys"
                value={filters.storeys}
                onChange={(e) =>
                  update({ storeys: e.target.value as StoreyType | 'any' })
                }
                className="w-full px-3 py-2.5 text-sm bg-[#FAFAFA] border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132] focus:bg-white"
              >
                <option value="any">All Storeys</option>
                <option value="Single Storey">Single Storey</option>
                <option value="Split-Level">Split-Level</option>
                <option value="Double Storey">Double Storey</option>
              </select>
            </div>

            {/* Lot Width & LHA Level */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-3">
              <div className="space-y-2.5">
                <label
                  htmlFor="filter-lot"
                  className="block text-xs font-semibold text-[#111827]"
                >
                  Block Frontage
                </label>
                <select
                  id="filter-lot"
                  value={filters.maxLotWidthM === 'any' ? 'any' : String(filters.maxLotWidthM)}
                  onChange={(e) =>
                    update({
                      maxLotWidthM:
                        e.target.value === 'any' ? 'any' : Number(e.target.value),
                    })
                  }
                  className="w-full px-2.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132] focus:bg-white"
                >
                  <option value="any">Any Width</option>
                  <option value="13">≤ 13m Lot</option>
                  <option value="15">≤ 15m Lot</option>
                  <option value="18">≤ 18m Lot</option>
                  <option value="25">Acreage / Wide</option>
                </select>
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="filter-lha"
                  className="block text-xs font-semibold text-[#111827]"
                >
                  LHA Tier
                </label>
                <select
                  id="filter-lha"
                  value={filters.minLhaTier}
                  onChange={(e) =>
                    update({ minLhaTier: e.target.value as LhaTier | 'any' })
                  }
                  className="w-full px-2.5 py-2.5 text-sm bg-[#FAFAFA] border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132] focus:bg-white"
                >
                  <option value="any">All Tiers</option>
                  <option value="LHA Silver">LHA Silver+</option>
                  <option value="LHA Gold">LHA Gold+</option>
                  <option value="LHA Platinum / NDIS">Platinum / NDIS</option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 3: Specific Adaptable Living Features Multi-Select Filter Bar */}
          <div className="pt-5 border-t border-[#E5E7EB] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#0F5132]"
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-[#111827]">
                  Filter by Specific Adaptable Living Features (LHA & NDIS Aligned)
                </span>
              </div>

              <label className="inline-flex items-center gap-2 text-xs text-[#374151] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={filters.includeOptionalFeatures}
                  onChange={(e) =>
                    update({ includeOptionalFeatures: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-[#D1D5DB] accent-[#0F5132]"
                />
                Include plans where feature is a pre-slab custom option
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ADAPTABLE_FEATURES.map((feature) => {
                const selected = filters.selectedFeatures.includes(feature.id);
                const count = featureMatchCounts[feature.id];
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => toggleFeature(feature.id)}
                    aria-pressed={selected}
                    className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-md border text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#0F5132] ${
                      selected
                        ? 'bg-[#0F5132] border-[#0F5132] text-white'
                        : 'bg-[#FAFAFA] border-[#E5E7EB] text-[#1F2937] hover:border-[#9CA3AF] hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-white/15 border-white/60 text-white'
                            : 'bg-white border-[#D1D5DB] text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="text-xs font-medium truncate">
                        {feature.shortLabel}
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        selected ? 'text-white/80' : 'text-[#6B7280]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Results Utility & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 mb-6">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-[#111827] font-medium tabular-nums">
              Showing <span className="font-semibold text-[#0F5132]">{filteredPlans.length}</span> of{' '}
              {HOUSE_PLANS.length} featured plans
            </p>
            {activeFilterCount > 0 && (
              <>
                <span className="text-[#D1D5DB]" aria-hidden="true">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => onChangeFilters(DEFAULT_FILTERS)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] hover:underline whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset {activeFilterCount} active {activeFilterCount === 1 ? 'filter' : 'filters'}
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCompare}
              disabled={comparedIds.length === 0}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                comparedIds.length > 0
                  ? 'bg-white border-[#0F5132] text-[#0F5132] hover:bg-[#ECF3EF]'
                  : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
              }`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
              Compare Plans ({comparedIds.length}/3)
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-plans" className="text-xs text-[#6B7280] whitespace-nowrap">
                Sort:
              </label>
              <select
                id="sort-plans"
                value={filters.sortBy}
                onChange={(e) =>
                  update({ sortBy: e.target.value as PlanFilterState['sortBy'] })
                }
                className="px-3 py-2 text-xs font-medium bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
              >
                <option value="recommended">Recommended</option>
                <option value="lha-desc">Highest LHA Adaptability</option>
                <option value="area-asc">Floor Area: Smallest First</option>
                <option value="area-desc">Floor Area: Largest First</option>
                <option value="beds-desc">Bedrooms: Most First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Plan Results Grid or Helpful Empty State */}
        {filteredPlans.length === 0 ? (
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-10 text-center max-w-2xl mx-auto">
            <h3 className="font-display text-xl font-semibold text-[#111827]">
              No standard plans match every filter simultaneously
            </h3>
            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
              Micstar Homes modifies any floorplan to suit specific sloping lots, corridor clearances, or NDIS requirements. Try enabling custom pre-slab options or relaxing your square footage range.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {!filters.includeOptionalFeatures && filters.selectedFeatures.length > 0 && (
                <button
                  type="button"
                  onClick={() => update({ includeOptionalFeatures: true })}
                  className="px-4 py-2.5 text-xs font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap"
                >
                  Include Custom Upgradeable Plans
                </button>
              )}
              <button
                type="button"
                onClick={() => onChangeFilters(DEFAULT_FILTERS)}
                className="px-4 py-2.5 text-xs font-medium text-[#111827] bg-[#F3F4F6] hover:bg-[#E5E7EB] rounded-md transition-colors whitespace-nowrap"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlans.map((plan) => {
              const isCompared = comparedIds.includes(plan.id);
              const compareFull = !isCompared && comparedIds.length >= 3;
              const matchedAdaptableLabels = plan.adaptableStandard
                .slice(0, 3)
                .map(
                  (id) =>
                    ADAPTABLE_FEATURES.find((f) => f.id === id)?.shortLabel ?? id
                );

              return (
                <article
                  key={plan.id}
                  className="group bg-white border border-[#E5E7EB] rounded-lg overflow-hidden flex flex-col transition-colors hover:border-[#9CA3AF]"
                >
                  {/* 4:3 Architectural Render */}
                  <button
                    type="button"
                    onClick={() => onInspectPlan(plan)}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#F3F4F6] text-left focus-visible:outline-2 focus-visible:outline-[#0F5132]"
                  >
                    <ResilientImage
                      src={plan.image}
                      alt={plan.imageAlt}
                      fallbackTitle={plan.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {/* Card Body — Zero Pill Sandwiches, Clean Unboxed Metadata */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs text-[#6B7280]">
                      <span className="font-medium text-[#0F5132]">{plan.lhaTier}</span>
                      <span aria-hidden="true">·</span>
                      <span>{plan.storeys}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {plan.minLotWidthM}m+ Lot
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectPlan(plan)}
                        className="font-display text-xl font-semibold text-[#111827] group-hover:text-[#0F5132] transition-colors text-left"
                      >
                        {plan.name}
                      </button>
                      <span className="font-mono text-sm font-semibold text-[#111827] whitespace-nowrap tabular-nums">
                        {formatArea(plan.areaSqFt, plan.areaSqM, areaUnit)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[#4B5563] line-clamp-2 leading-relaxed">
                      {plan.summary}
                    </p>

                    {/* Tabular Spec Row */}
                    <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-mono text-[#374151] tabular-nums">
                      <span>
                        {plan.bedrooms} Bed · {plan.bathrooms} Bath · {plan.garage} Car
                      </span>
                      <span className="text-[#6B7280]">
                        {plan.corridorWidthMm}mm hall
                      </span>
                    </div>

                    {/* Clean Unboxed Adaptable Living Summary */}
                    <p className="mt-3 text-xs text-[#4B5563]">
                      <span className="font-medium text-[#111827]">Adaptable:</span>{' '}
                      {matchedAdaptableLabels.join(' · ')}
                      {plan.adaptableStandard.length > 3
                        ? ` + ${plan.adaptableStandard.length - 3} more`
                        : ''}
                    </p>

                    {/* Card Footer Actions */}
                    <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectPlan(plan)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5132] hover:text-[#0A3A24] transition-colors whitespace-nowrap"
                      >
                        Inspect Floorplan
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        disabled={compareFull}
                        onClick={() => onToggleCompare(plan.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          isCompared
                            ? 'bg-[#ECF3EF] border-[#0F5132] text-[#0F5132]'
                            : compareFull
                            ? 'bg-[#F9FAFB] border-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                            : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#111827]'
                        }`}
                      >
                        {isCompared ? 'Compared' : 'Compare'}
                      </button>
                    </div>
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
