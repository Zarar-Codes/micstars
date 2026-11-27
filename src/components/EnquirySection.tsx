import { FormEvent, useEffect, useState } from 'react';
import { Check, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ADAPTABLE_FEATURES, AdaptableFeatureId, FacadeName } from '../data/plans';

export interface EnquiryPreload {
  planLabel: string;
  facade?: FacadeName;
  adaptableFeatures: AdaptableFeatureId[];
}

interface EnquirySectionProps {
  preload: EnquiryPreload | null;
  onClearPreload: () => void;
}

export function EnquirySection({
  preload,
  onClearPreload,
}: EnquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [suburb, setSuburb] = useState('');
  const [blockType, setBlockType] = useState('Flat Residential Block');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preload) return;
    setSubmitted(false);
    const featureNames = preload.adaptableFeatures
      .map((id) => ADAPTABLE_FEATURES.find((f) => f.id === id)?.shortLabel)
      .filter(Boolean);
    const facadeNote = preload.facade ? ` with the ${preload.facade} facade` : '';
    const featureSentence =
      featureNames.length > 0
        ? ` Key adaptable living requirements: ${featureNames.join(', ')}.`
        : '';
    setNotes(
      `I would like floorplan pricing and a site suitability check for ${preload.planLabel}${facadeNote}.${featureSentence}`
    );
  }, [preload]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name so our Gympie team knows who to contact.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    if (cleanedPhone.length < 8) {
      setError('Please enter a valid Australian phone or mobile number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="py-16 sm:py-24 bg-white border-t border-[#E5E7EB]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Builder Contact & Regional Credentials */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#0F5132] mb-2">
                04. Site Assessment & Custom Quote
              </p>
              <h2
                id="enquire-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight text-balance"
              >
                Speak Directly with Your Local Gympie Master Builder
              </h2>
              <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
                Bring your land contract, sloping block contour survey, or NDIS brief. We review setbacks, orientation, and adaptable living tolerances before you commit to a deposit.
              </p>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] text-sm">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0F5132] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#111827]">Service Regions</p>
                  <p className="text-[#4B5563] mt-0.5">
                    Gympie, Southside, Victory Heights, Mary Valley, Tin Can Bay, Rainbow Beach & Cooloola Coast QLD
                  </p>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#0F5132] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#111827]">Accreditations & Standards</p>
                  <p className="text-[#4B5563] mt-0.5">
                    Master Builders Queensland · HIA Member · Livable Housing Australia (LHA) & NDIS SDA Aligned Builds
                  </p>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0F5132] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#111827]">Direct Consultation Response</p>
                  <p className="text-[#4B5563] mt-0.5">
                    Fixed-price tender guidance and preliminary block fit review within 1–2 business days.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#ECF3EF] text-[#0F5132]">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#111827]">
                    Consultation Request Received
                  </h3>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    Thank you, <span className="font-medium text-[#111827]">{fullName}</span>. Our Micstar Homes Gympie team has logged your enquiry for{' '}
                    <span className="font-medium text-[#111827]">
                      {suburb.trim() || 'your Queensland lot'}
                    </span>{' '}
                    ({blockType}) and will reach out to <span className="font-mono text-xs">{email}</span> within 1–2 business days with preliminary plan fit notes.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setSuburb('');
                        setNotes('');
                        onClearPreload();
                      }}
                      className="px-4 py-2 text-xs font-medium text-[#0F5132] bg-white border border-[#0F5132] rounded-md hover:bg-[#ECF3EF] transition-colors"
                    >
                      Submit Another Plan Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {preload && (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#ECF3EF] border border-[#0F5132]/25 rounded-md text-xs text-[#0F5132]">
                      <span>
                        Selected brief: <strong className="font-semibold">{preload.planLabel}</strong>
                        {preload.facade ? ` · ${preload.facade} Facade` : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onClearPreload();
                          setNotes('');
                        }}
                        className="underline hover:no-underline whitespace-nowrap shrink-0"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="px-4 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-md text-xs font-medium text-[#991B1B]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sarah Mitchell"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0412 345 678"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sarah@example.com.au"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enquiry-suburb"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Suburb or Estate (Optional)
                      </label>
                      <input
                        id="enquiry-suburb"
                        type="text"
                        value={suburb}
                        onChange={(e) => setSuburb(e.target.value)}
                        placeholder="e.g. Southside, Victory Heights, Tin Can Bay"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-block"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Land & Build Type
                    </label>
                    <select
                      id="enquiry-block"
                      value={blockType}
                      onChange={(e) => setBlockType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132]"
                    >
                      <option value="Flat Residential Block">Flat Residential Block</option>
                      <option value="Sloping / Split-Level Block">Sloping / Split-Level Block</option>
                      <option value="Acreage / Rural Property">Acreage / Rural Property</option>
                      <option value="NDIS / LHA Adaptable Build">NDIS / LHA Adaptable Build</option>
                      <option value="Seeking House & Land Package">Seeking House & Land Package</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Plan Preferences & Adaptable Living Notes
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your lot frontage, preferred square footage, bedroom count, or LHA/NDIS requirements..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D1D5DB] rounded-md text-[#111827] focus:outline-none focus:border-[#0F5132] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-[#0F5132] hover:bg-[#0A3A24] rounded-md transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
                  >
                    Request Consultation & Plan Estimate
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
