import { useEffect, useState } from 'react';
import { X, Check, Plus, ArrowRight, Layers, Eye } from 'lucide-react';
import {
  ADAPTABLE_FEATURES,
  FACADE_SPECS,
  FacadeName,
  HousePlan,
  formatDualArea,
} from '../data/plans';
import { ResilientImage } from './ResilientImage';
import { SchematicFloorplan } from './SchematicFloorplan';

interface PlanDetailModalProps {
  plan: HousePlan | null;
  areaUnit: 'sqft' | 'sqm';
  isCompared: boolean;
  onToggleCompare: (planId: string) => void;
  onClose: () => void;
  onEnquirePlan: (plan: HousePlan, selectedFacade: FacadeName) => void;
}

export function PlanDetailModal({
  plan,
  areaUnit,
  isCompared,
  onToggleCompare,
  onClose,
  onEnquirePlan,
}: PlanDetailModalProps) {
  const [viewMode, setViewMode] = useState<'floorplan' | 'exterior'>('floorplan');
  const [showAdaptableOverlay, setShowAdaptableOverlay] = useState(true);
  const [selectedFacade, setSelectedFacade] = useState<FacadeName>(
    plan?.defaultFacade ?? 'Sirocco'
  );

  useEffect(() => {
    if (plan) {
      setSelectedFacade(plan.defaultFacade);
      setViewMode('floorplan');
      setShowAdaptableOverlay(true);
    }
  }, [plan]);

  useEffect(() => {
    if (!plan) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [plan, onClose]);

  if (!plan) return null;

  const facadeInfo = FACADE_SPECS[selectedFacade];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-[#E5E7EB] rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563] mb-1">
              <span>{plan.series}</span>
              <span aria-hidden="true">·</span>
              <span>{plan.storeys}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0F5132]">{plan.lhaTier}</span>
              {plan.ndisSuitable && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#0F5132]">NDIS SDA Ready</span>
                </>
              )}
            </div>
            <h2
              id="plan-detail-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight"
            >
              {plan.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close plan specification"
            className="p-2.5 text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-[#0F5132]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Interactive Visual Switcher + Floorplan / Facade Canvas */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center p-1 bg-[#F3F4F6] rounded-md">
                <button
                  type="button"
                  onClick={() => setViewMode('floorplan')}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                    viewMode === 'floorplan'
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  Interactive Floorplan
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('exterior')}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                    viewMode === 'exterior'
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Exterior Facade
                </button>
              </div>

              {viewMode === 'floorplan' && (
                <button
                  type="button"
                  onClick={() => setShowAdaptableOverlay((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    showAdaptableOverlay
                      ? 'bg-[#ECF3EF] border-[#0F5132] text-[#0F5132]'
                      : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#9CA3AF]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 ${
                      showAdaptableOverlay ? 'opacity-100' : 'opacity-30'
                    }`}
                    aria-hidden="true"
                  />
                  Highlight Adaptable Living Zones
                </button>
              )}
            </div>

            {viewMode === 'floorplan' ? (
              <SchematicFloorplan
                plan={plan}
                showAdaptableOverlay={showAdaptableOverlay}
              />
            ) : (
              <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F3F4F6]">
                <ResilientImage
                  src={plan.image}
                  alt={plan.imageAlt}
                  fallbackTitle={plan.name}
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            )}
          </div>

          {/* Core Architectural Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#E5E7EB]">
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Total Floor Area</p>
              <p className="font-mono text-base font-semibold text-[#111827] tabular-nums">
                {formatDualArea(plan.areaSqFt, plan.areaSqM, areaUnit)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Accommodation</p>
              <p className="font-mono text-base font-semibold text-[#111827] tabular-nums">
                {plan.bedrooms} Bed · {plan.bathrooms} Bath · {plan.garage} Car
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Min Lot Dimensions</p>
              <p className="font-mono text-base font-semibold text-[#111827] tabular-nums">
                {plan.minLotWidthM}m × {plan.minLotDepthM}m
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B7280] mb-1">Clear Circulation</p>
              <p className="font-mono text-base font-semibold text-[#0F5132] tabular-nums">
                {plan.corridorWidthMm}mm Hall · {plan.doorwayClearanceMm}mm Doors
              </p>
            </div>
          </div>

          {/* Two-Column Breakdown: Overview + Room Schedule & Facades */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#111827] mb-2">
                  Architectural Overview
                </h3>
                <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                  {plan.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {plan.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#374151]"
                    >
                      <Check
                        className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Facade Customisation Selector */}
              <div className="pt-5 border-t border-[#E5E7EB]">
                <h3 className="font-display text-lg font-semibold text-[#111827] mb-1">
                  Select Front Facade Style
                </h3>
                <p className="text-xs text-[#6B7280] mb-3">
                  Every Micstar Homes floorplan can be paired with multiple Queensland architectural elevations.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {plan.availableFacades.map((facade) => (
                    <button
                      key={facade}
                      type="button"
                      onClick={() => setSelectedFacade(facade)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        selectedFacade === facade
                          ? 'bg-[#0F5132] text-white border-[#0F5132]'
                          : 'bg-white text-[#374151] border-[#D1D5DB] hover:border-[#111827]'
                      }`}
                    >
                      {facade} Facade
                    </button>
                  ))}
                </div>
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-md p-4 space-y-1.5 text-sm">
                  <p className="font-medium text-[#111827]">
                    {facadeInfo.name} Specification
                  </p>
                  <p className="text-[#4B5563]">
                    <span className="font-medium text-[#111827]">Roofline:</span>{' '}
                    {facadeInfo.roofline}
                  </p>
                  <p className="text-[#4B5563]">
                    <span className="font-medium text-[#111827]">Materials:</span>{' '}
                    {facadeInfo.cladding}
                  </p>
                  <p className="text-[#4B5563]">{facadeInfo.character}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Area Breakdown & Room Dimensions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-5">
                <h3 className="font-display text-base font-semibold text-[#111827] mb-3">
                  Area Schedule
                </h3>
                <dl className="divide-y divide-[#E5E7EB] text-sm">
                  <div className="py-2 flex justify-between">
                    <dt className="text-[#4B5563]">Internal Living</dt>
                    <dd className="font-mono font-medium text-[#111827] tabular-nums">
                      {Math.round(plan.livingSqM * 10.7639).toLocaleString()} sq ft ({plan.livingSqM} m²)
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-[#4B5563]">Covered Alfresco / Veranda</dt>
                    <dd className="font-mono font-medium text-[#111827] tabular-nums">
                      {Math.round(plan.alfrescoSqM * 10.7639).toLocaleString()} sq ft ({plan.alfrescoSqM} m²)
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-[#4B5563]">Garage</dt>
                    <dd className="font-mono font-medium text-[#111827] tabular-nums">
                      {Math.round(plan.garageSqM * 10.7639).toLocaleString()} sq ft ({plan.garageSqM} m²)
                    </dd>
                  </div>
                  <div className="pt-2.5 flex justify-between font-semibold">
                    <dt className="text-[#111827]">Total Under Roof</dt>
                    <dd className="font-mono text-[#0F5132] tabular-nums">
                      {plan.areaSqFt.toLocaleString()} sq ft ({plan.areaSqM} m²)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-5">
                <h3 className="font-display text-base font-semibold text-[#111827] mb-3">
                  Key Room Dimensions
                </h3>
                <dl className="divide-y divide-[#E5E7EB] text-sm">
                  {plan.roomDimensions.map((item) => (
                    <div key={item.room} className="py-2 flex justify-between gap-3">
                      <dt className="text-[#4B5563]">{item.room}</dt>
                      <dd className="font-mono text-[#111827] whitespace-nowrap tabular-nums">
                        {item.size}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Complete Adaptable Living Feature Matrix */}
          <div className="pt-6 border-t border-[#E5E7EB]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="font-display text-lg font-semibold text-[#111827]">
                Adaptable Living & LHA Compliance Checklist
              </h3>
              <p className="text-xs text-[#4B5563]">
                Included provisions are drafted directly into base construction drawings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ADAPTABLE_FEATURES.map((feature) => {
                const isStandard = plan.adaptableStandard.includes(feature.id);
                const isOptional = plan.adaptableOptional.includes(feature.id);
                return (
                  <div
                    key={feature.id}
                    className={`p-4 rounded-md border flex items-start justify-between gap-3 ${
                      isStandard
                        ? 'bg-[#F8FAF9] border-[#0F5132]/30'
                        : 'bg-white border-[#E5E7EB]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium text-[#111827]">
                        {feature.label}
                      </p>
                      <p className="font-mono text-xs text-[#6B7280] mt-0.5">
                        {feature.technicalSpec}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 mt-0.5 ${
                        isStandard
                          ? 'text-[#0F5132]'
                          : isOptional
                          ? 'text-[#374151]'
                          : 'text-[#9CA3AF]'
                      }`}
                    >
                      {isStandard
                        ? 'Included'
                        : isOptional
                        ? 'Custom Option'
                        : 'N/A'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 bg-white border-t border-[#E5E7EB] px-6 py-4">
          <button
            type="button"
            onClick={() => onToggleCompare(plan.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              isCompared
                ? 'bg-[#ECF3EF] border-[#0F5132] text-[#0F5132]'
                : 'bg-white border-[#D1D5DB] text-[#374151] hover:border-[#111827]'
            }`}
          >
            {isCompared ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Added to Compare
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                Add to Comparison
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onEnquirePlan(plan, selectedFacade)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
          >
            Enquire About {plan.name} ({selectedFacade})
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
