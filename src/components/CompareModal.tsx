import { useEffect } from 'react';
import { X, ArrowRight, Trash2 } from 'lucide-react';
import {
  ADAPTABLE_FEATURES,
  FacadeName,
  HousePlan,
  formatDualArea,
} from '../data/plans';
import { ResilientImage } from './ResilientImage';

interface CompareModalProps {
  plans: HousePlan[];
  areaUnit: 'sqft' | 'sqm';
  isOpen: boolean;
  onClose: () => void;
  onRemovePlan: (planId: string) => void;
  onInspectPlan: (plan: HousePlan) => void;
  onEnquirePlan: (plan: HousePlan, facade: FacadeName) => void;
}

export function CompareModal({
  plans,
  areaUnit,
  isOpen,
  onClose,
  onRemovePlan,
  onInspectPlan,
  onEnquirePlan,
}: CompareModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || plans.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E7EB] rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-white border-b border-[#E5E7EB] px-6 py-5">
          <div>
            <h2
              id="compare-modal-title"
              className="font-display text-2xl font-semibold text-[#111827] tracking-tight"
            >
              Side-by-Side Plan Comparison
            </h2>
            <p className="text-xs text-[#4B5563] mt-0.5">
              Comparing {plans.length} selected Micstar Homes architectural floorplans across dimensions and LHA standards.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison table"
            className="p-2.5 text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB]">
                <th className="w-56 py-3 pr-4 align-top text-xs font-medium text-[#6B7280]">
                  Specification
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} className="py-3 px-4 align-top min-w-[210px]">
                    <div className="space-y-3">
                      <div className="overflow-hidden rounded-md border border-[#E5E7EB] aspect-[4/3]">
                        <ResilientImage
                          src={plan.image}
                          alt={plan.imageAlt}
                          fallbackTitle={plan.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-xs text-[#0F5132] font-medium">
                          {plan.lhaTier}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onInspectPlan(plan);
                          }}
                          className="font-display text-lg font-semibold text-[#111827] hover:text-[#0F5132] text-left transition-colors"
                        >
                          {plan.name}
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onEnquirePlan(plan, plan.defaultFacade);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5132] hover:underline whitespace-nowrap"
                        >
                          Enquire
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemovePlan(plan.id)}
                          className="inline-flex items-center gap-1 text-xs text-[#6B7280] hover:text-[#111827] whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">Total Floor Area</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-mono text-xs text-[#111827] tabular-nums">
                    {formatDualArea(p.areaSqFt, p.areaSqM, areaUnit)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">Bed / Bath / Car</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-mono text-xs text-[#111827] tabular-nums">
                    {p.bedrooms} Bed · {p.bathrooms} Bath · {p.garage} Car
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">Storeys & Block</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-xs text-[#111827]">
                    {p.storeys}
                    {p.slopingBlockReady ? ' · Sloping-Ready' : ' · Level Lot'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">Min Lot Width × Depth</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-mono text-xs text-[#111827] tabular-nums">
                    {p.minLotWidthM}m × {p.minLotDepthM}m
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">Hallway / Door Clear</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 font-mono text-xs text-[#0F5132] font-medium tabular-nums">
                    {p.corridorWidthMm}mm / {p.doorwayClearanceMm}mm
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-[#374151]">NDIS SDA Suitability</td>
                {plans.map((p) => (
                  <td key={p.id} className="py-3 px-4 text-xs text-[#111827]">
                    {p.ndisSuitable ? 'Aligned (SDA Pathway)' : 'Private Adaptable'}
                  </td>
                ))}
              </tr>

              {/* Adaptable Living Section Divider */}
              <tr className="bg-[#F9FAFB]">
                <td
                  colSpan={plans.length + 1}
                  className="py-2.5 px-2 font-display text-xs font-semibold text-[#111827]"
                >
                  Adaptable Living Feature Breakdown
                </td>
              </tr>

              {ADAPTABLE_FEATURES.map((feature) => (
                <tr key={feature.id}>
                  <td className="py-2.5 pr-4 text-xs text-[#374151]">
                    {feature.label}
                  </td>
                  {plans.map((p) => {
                    const isStd = p.adaptableStandard.includes(feature.id);
                    const isOpt = p.adaptableOptional.includes(feature.id);
                    return (
                      <td key={p.id} className="py-2.5 px-4 text-xs">
                        <span
                          className={
                            isStd
                              ? 'font-medium text-[#0F5132]'
                              : isOpt
                              ? 'text-[#374151]'
                              : 'text-[#9CA3AF]'
                          }
                        >
                          {isStd
                            ? 'Included Standard'
                            : isOpt
                            ? 'Optional Upgrade'
                            : 'Not Included'}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
