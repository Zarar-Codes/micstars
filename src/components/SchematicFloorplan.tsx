import { HousePlan } from '../data/plans';

interface SchematicFloorplanProps {
  plan: HousePlan;
  showAdaptableOverlay: boolean;
}

export function SchematicFloorplan({
  plan,
  showAdaptableOverlay,
}: SchematicFloorplanProps) {
  const hasFeature = (id: HousePlan['adaptableStandard'][number]) =>
    plan.adaptableStandard.includes(id);

  const hasTurning = hasFeature('wheelchair-turning');
  const hasLift = hasFeature('adaptable-stairway');
  const hasDualWing = hasFeature('dual-living-wing');
  const hasHobless = hasFeature('hobless-showers');
  const hasReinforced = hasFeature('reinforced-walls');

  return (
    <div className="w-full bg-[#F8FAF9] border border-[#E5E7EB] rounded-lg p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[#E5E7EB]">
        <div>
          <p className="font-display text-sm font-semibold text-[#111827]">
            Indicative Floorplan Schematic — {plan.name}
          </p>
          <p className="font-mono text-xs text-[#4B5563] tabular-nums">
            Min Lot {plan.minLotWidthM}m × {plan.minLotDepthM}m · Hallway {plan.corridorWidthMm}mm · Doors {plan.doorwayClearanceMm}mm
          </p>
        </div>
        <span className="font-mono text-xs text-[#0F5132] font-medium">
          {showAdaptableOverlay ? 'Adaptable Zones Highlighted' : 'Standard Architectural Layout'}
        </span>
      </div>

      <div className="w-full aspect-[16/10] flex items-center justify-center">
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full"
          role="img"
          aria-label={`Architectural floorplan schematic for ${plan.name}`}
        >
          {/* Architectural drafting grid */}
          <defs>
            <pattern id="draftGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect x="0" y="0" width="640" height="400" fill="url(#draftGrid)" />

          {/* Lot boundary dashed lines */}
          <rect
            x="24"
            y="24"
            width="592"
            height="352"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <text
            x="320"
            y="16"
            textAnchor="middle"
            className="fill-[#6B7280] font-mono text-[10px]"
          >
            REAR GARDEN / NORTH ORIENTATION ({plan.minLotWidthM}m MIN FRONTAGE)
          </text>

          {/* Main Building Envelope */}
          <g stroke="#1F2937" strokeWidth="2.5" fill="#FFFFFF">
            {/* Garage bottom-left */}
            <rect x="56" y="232" width="164" height="120" />
            {/* Entry / Hallway spine */}
            <rect x="220" y="186" width="84" height="166" fill="#F9FAFB" />
            {/* Front Bed / Media / Dual Wing right-front */}
            <rect x="304" y="218" width="280" height="134" />
            {/* Main Open Kitchen / Living / Dining */}
            <rect x="220" y="56" width="364" height="162" />
            {/* Alfresco / Veranda top-left */}
            <rect
              x="56"
              y="56"
              width="164"
              height="94"
              fill="#F3F4F6"
              strokeDasharray="5 3"
            />
            {/* Master Suite + Accessible Ensuite middle-left */}
            <rect x="56" y="150" width="164" height="82" />
          </g>

          {/* Internal partitions */}
          <g stroke="#374151" strokeWidth="1.4" fill="none">
            {/* Ensuite split inside Master */}
            <line x1="152" y1="150" x2="152" y2="232" />
            {/* Kitchen island */}
            <rect x="364" y="114" width="110" height="28" fill="#F3F4F6" stroke="#4B5563" />
            {/* Right front bedrooms / dual wing partition */}
            <line x1="444" y1="218" x2="444" y2="352" />
            {hasDualWing && (
              <>
                <line x1="444" y1="286" x2="584" y2="286" />
                <line x1="444" y1="218" x2="444" y2="352" stroke="#111827" strokeWidth="3" />
              </>
            )}
            {hasLift && (
              <rect
                x="270"
                y="224"
                width="34"
                height="40"
                fill="#F3F4F6"
                stroke="#374151"
                strokeDasharray="3 2"
              />
            )}
          </g>

          {/* Architectural Room Labels */}
          <g className="font-mono text-[10px] fill-[#1F2937]" textAnchor="middle">
            <text x="138" y="290" fontWeight="600">
              {plan.garage === 1 ? 'ACCESSIBLE GARAGE' : 'DOUBLE GARAGE'}
            </text>
            <text x="138" y="306" className="fill-[#6B7280] text-[9px]">
              {plan.garageSqM} m²
            </text>

            <text x="138" y="102" fontWeight="600">
              {plan.archetype === 'homestead' ? 'WRAP VERANDA' : 'COVERED ALFRESCO'}
            </text>
            <text x="138" y="118" className="fill-[#6B7280] text-[9px]">
              {plan.alfrescoSqM} m² · FLUSH SILL
            </text>

            <text x="104" y="188" fontWeight="600">
              MASTER SUITE
            </text>
            <text x="104" y="203" className="fill-[#6B7280] text-[9px]">
              ENTRY LEVEL
            </text>

            <text x="186" y="188" fontWeight="600">
              ENSUITE
            </text>
            <text x="186" y="202" className="fill-[#6B7280] text-[8.5px]">
              {hasHobless ? 'HOBLESS' : 'BATH'}
            </text>

            <text x="262" y="308" fontWeight="600">
              ENTRY
            </text>
            <text x="262" y="322" className="fill-[#6B7280] text-[8.5px]">
              {plan.corridorWidthMm}mm
            </text>

            <text x="418" y="88" fontWeight="600">
              OPEN LIVING / DINING / KITCHEN
            </text>
            <text x="419" y="132" className="fill-[#4B5563] text-[8.5px]">
              ISLAND BENCH
            </text>

            <text x="374" y="284" fontWeight="600">
              {plan.bedrooms >= 4 ? 'BED 2 & BED 3' : 'BEDROOM 2'}
            </text>
            <text x="374" y="298" className="fill-[#6B7280] text-[9px]">
              {plan.storeys === 'Single Storey' ? '+ MAIN BATH' : '+ LOWER STAIR'}
            </text>

            <text x="514" y="254" fontWeight="600">
              {hasDualWing ? 'DUAL-LIVING WING' : plan.bedrooms >= 4 ? 'BED 4 / MEDIA' : 'MEDIA / STUDY'}
            </text>
            <text x="514" y="269" className="fill-[#6B7280] text-[8.5px]">
              {hasDualWing ? 'INDEPENDENT ENTRY' : 'FLEXIBLE ZONE'}
            </text>
            {hasDualWing && (
              <text x="514" y="324" className="fill-[#4B5563] text-[8.5px]">
                KITCHENETTE + ACCESS BATH
              </text>
            )}
          </g>

          {/* Adaptable Living Architectural Overlay */}
          {showAdaptableOverlay && (
            <g>
              {/* Continuous Step-Free Path from Street through Entry & Spine to Alfresco */}
              <path
                d="M 262 376 L 262 178 L 220 178 M 262 178 L 262 104 L 220 104 M 262 178 L 340 178"
                fill="none"
                stroke="#0F5132"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="8 5"
              />
              {/* Step-Free Entry marker */}
              <rect
                x="230"
                y="354"
                width="64"
                height="18"
                rx="3"
                fill="#0F5132"
              />
              <text
                x="262"
                y="366"
                textAnchor="middle"
                className="fill-white font-mono text-[8.5px]"
              >
                STEP-FREE
              </text>

              {/* Reinforced Grab-Rail Walls around Ensuite */}
              {hasReinforced && (
                <rect
                  x="153"
                  y="151"
                  width="66"
                  height="80"
                  fill="#0F5132"
                  fillOpacity="0.12"
                  stroke="#0F5132"
                  strokeWidth="2.5"
                />
              )}

              {/* 1500mm Wheelchair Turning Circles */}
              {hasTurning && (
                <g>
                  <circle
                    cx="326"
                    cy="158"
                    r="24"
                    fill="#0F5132"
                    fillOpacity="0.14"
                    stroke="#0F5132"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="326"
                    y="161"
                    textAnchor="middle"
                    className="fill-[#0F5132] font-mono text-[8px] font-semibold"
                  >
                    Ø1500
                  </text>

                  <circle
                    cx="186"
                    cy="210"
                    r="16"
                    fill="#0F5132"
                    fillOpacity="0.16"
                    stroke="#0F5132"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                </g>
              )}

              {/* Future Lift Shaft Provision */}
              {hasLift && (
                <g>
                  <rect
                    x="270"
                    y="224"
                    width="34"
                    height="40"
                    fill="#0F5132"
                    fillOpacity="0.22"
                    stroke="#0F5132"
                    strokeWidth="2"
                  />
                  <text
                    x="287"
                    y="247"
                    textAnchor="middle"
                    className="fill-[#0F5132] font-mono text-[8px] font-semibold"
                  >
                    LIFT
                  </text>
                </g>
              )}

              {/* Dual-Living Acoustic Wall & Separate Entry */}
              {hasDualWing && (
                <g>
                  <line
                    x1="444"
                    y1="218"
                    x2="444"
                    y2="352"
                    stroke="#0F5132"
                    strokeWidth="4"
                  />
                  <path
                    d="M 596 290 L 580 290"
                    stroke="#0F5132"
                    strokeWidth="3.5"
                  />
                  <rect
                    x="456"
                    y="334"
                    width="116"
                    height="15"
                    rx="2"
                    fill="#0F5132"
                  />
                  <text
                    x="514"
                    y="344"
                    textAnchor="middle"
                    className="fill-white font-mono text-[8px]"
                  >
                    SEPARATE WING ENTRY
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#4B5563]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-5 border-t-2 border-dashed border-[#0F5132]" />
          Continuous step-free access ({plan.corridorWidthMm}mm clear)
        </span>
        {hasReinforced && (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 bg-[#0F5132]/15 border border-[#0F5132]" />
            Reinforced grab-rail wet zone
          </span>
        )}
        {hasTurning && (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 rounded-full border border-dashed border-[#0F5132] bg-[#0F5132]/15" />
            1500mm turning circle
          </span>
        )}
        {hasLift && (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-3.5 h-3.5 bg-[#0F5132]/25 border border-[#0F5132]" />
            Lift-ready stacked shaft
          </span>
        )}
      </div>
    </div>
  );
}
