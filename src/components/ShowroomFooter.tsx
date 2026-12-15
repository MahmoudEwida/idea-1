import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CLOSING_DETAIL_IMAGE, GarmentPiece } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface ShowroomFooterProps {
  presetNote: string;
  savedPieces: GarmentPiece[];
  onScrollTo: (sectionId: string) => void;
}

const BOOKING_EDITS = ['Bridal', 'Tailoring', 'Private Living', 'Full Wardrobe'];

export function ShowroomFooter({
  presetNote,
  savedPieces,
  onScrollTo,
}: ShowroomFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedEdit, setSelectedEdit] = useState('Tailoring');
  const [notes, setNotes] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!presetNote) return;
    const matched = BOOKING_EDITS.find(
      (item) => item.toLowerCase() === presetNote.toLowerCase()
    );
    if (matched) {
      setSelectedEdit(matched);
    } else {
      setNotes(`Requested cloth / look reference: ${presetNote}`);
    }
    setConfirmedRef(null);
  }, [presetNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `MS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  return (
    <div className="relative z-10 bg-transparent">

      {/* Interactive Private Fitting Booking Section (2-Column Architectural Form) */}
      <section
        id="book-fitting"
        aria-label="Request a Private Fitting"
        className="w-full bg-transparent py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-16 border-t border-[#1A1918]/12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Column: Headline Stacked Over Horizontal Atelier Detail Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
                Private Appointments
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.06] text-[#1A1918] font-normal">
                Book a
                <br />
                <span className="italic font-light text-[#433E38]">
                  private fitting.
                </span>
              </h2>
              <p className="mt-4 text-sm text-[#7A756D] max-w-sm leading-relaxed">
                Reserve a complimentary ninety-minute consultation in Paris or
                Milan with our head cutter.
              </p>
            </div>

            <div className="mt-10 aspect-[16/10] w-full max-w-md overflow-hidden bg-[#E7E2D9]">
              <EditorialImage
                src={CLOSING_DETAIL_IMAGE}
                alt="Forged tailor shears and mother-of-pearl buttons resting on raw linen"
                fallbackTone="from-[#E6E0D6] to-[#CFC6B8]"
                fallbackLabel="Atelier Tools & Haberdashery"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Minimalist Bottom-Border Architectural Form */}
          <div className="lg:col-span-7 lg:pt-4">
            {confirmedRef ? (
              <div className="py-12 px-8 border border-[#1A1918]/12 bg-[#EFECE6]/70">
                <div className="w-11 h-11 rounded-full bg-[#1A1918] text-[#F4F2EE] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
                <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-[#7A756D] tabular-nums">
                  Fitting Request Received &middot; Ref {confirmedRef}
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1A1918] font-normal">
                  Thank you,{' '}
                  <span className="italic font-light">{name || 'Madame'}</span>.
                </h3>
                <p className="mt-3 text-sm text-[#7A756D] max-w-md leading-relaxed">
                  Our Paris salon director will confirm your private{' '}
                  <span className="text-[#1A1918]">{selectedEdit.toLowerCase()}</span>{' '}
                  fitting window at{' '}
                  <span className="text-[#1A1918]">{email}</span> within one
                  atelier day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedRef(null);
                    setName('');
                    setEmail('');
                    setNotes('');
                  }}
                  className="mt-7 text-[10px] uppercase tracking-[0.18em] text-[#1A1918] border-b border-[#1A1918]/40 pb-1 hover:border-[#1A1918] transition-colors cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {savedPieces.length > 0 && (
                  <div className="px-4 py-3 bg-[#ECE9E3] border border-[#1A1918]/10 text-xs text-[#7A756D]">
                    <span className="text-[#1A1918] font-medium tabular-nums">
                      {savedPieces.length}{' '}
                      {savedPieces.length === 1 ? 'piece' : 'pieces'}
                    </span>{' '}
                    from your Fitting Selection will automatically be attached
                    to this consultation request.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <label className="block">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7A756D] mb-2">
                      Your Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Claire de Montfort"
                      className="w-full py-3 bg-transparent border-0 border-b border-[#1A1918]/25 text-base text-[#1A1918] placeholder:text-[#7A756D]/50 focus:outline-none focus:border-[#1A1918] transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7A756D] mb-2">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@domain.com"
                      className="w-full py-3 bg-transparent border-0 border-b border-[#1A1918]/25 text-base text-[#1A1918] placeholder:text-[#7A756D]/50 focus:outline-none focus:border-[#1A1918] transition-colors"
                    />
                  </label>
                </div>

                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7A756D] mb-3.5">
                    Select Edit
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {BOOKING_EDITS.map((item) => {
                      const active = selectedEdit === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setSelectedEdit(item)}
                          className={`px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.16em] border transition-colors duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#1A1918] text-[#F4F2EE] border-[#1A1918]'
                              : 'bg-transparent text-[#1A1918] border-[#1A1918]/20 hover:border-[#1A1918]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#7A756D] mb-2">
                    Notes &amp; Preferred Cloths
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your preferred salon (Paris or Milan), season, or cloth preferences..."
                    className="w-full py-3 bg-transparent border-0 border-b border-[#1A1918]/25 text-base text-[#1A1918] placeholder:text-[#7A756D]/50 focus:outline-none focus:border-[#1A1918] transition-colors resize-none"
                  />
                </label>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[11px] text-[#7A756D]">
                    Paris &middot; Milan &middot; Private Trunk Visits
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1A1918] text-[#F4F2EE] text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#312F2C] transition-colors duration-200 cursor-pointer"
                  >
                    <span>Request a Fitting</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Architectural Deep Espresso Charcoal Footer */}
      <footer className="w-full bg-[#1E1D1B] text-[#F4F2EE] pt-16 sm:pt-20 pb-12 px-6 sm:px-10 lg:px-16 border-t border-[#F4F2EE]/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F4F2EE]/12">
            {/* Left Brand Manifesto */}
            <div className="md:col-span-5">
              <p className="font-serif text-2xl tracking-[0.12em] uppercase text-[#F4F2EE]">
                Maison Sélène
              </p>
              <p className="mt-4 font-serif italic font-light text-lg text-[#F4F2EE]/75 max-w-sm leading-relaxed">
                Cut individually to the woman who wears it—quiet luxury crafted
                slowly by hand in Paris.
              </p>
            </div>

            {/* 3 Clean Uppercase Link Columns */}
            <div className="md:col-span-2 flex flex-col gap-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/45 mb-1">
                House
              </p>
              {[
                { id: 'hero', label: 'Lookbook' },
                { id: 'collections', label: 'Collections' },
                { id: 'craft', label: 'Craftsmanship' },
                { id: 'fabrics', label: 'Cloth Library' },
                { id: 'process', label: 'Process' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onScrollTo(link.id)}
                  className="text-left text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/70 hover:text-[#F4F2EE] transition-colors cursor-pointer w-fit"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="md:col-span-3 flex flex-col gap-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/45 mb-1">
                Salons
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/80">
                14 Rue Saint-Honoré, Paris
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/60">
                Via Brera 28, Milano
              </p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/50 pt-1">
                Tue – Sat &middot; 10:00 – 19:00
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2.5">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/45 mb-1">
                Concierge
              </p>
              <button
                type="button"
                onClick={() => onScrollTo('book-fitting')}
                className="text-left text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/70 hover:text-[#F4F2EE] transition-colors cursor-pointer w-fit"
              >
                Book Fitting
              </button>
              <a
                href="mailto:atelier@maisonselene.paris"
                className="text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/70 hover:text-[#F4F2EE] transition-colors w-fit"
              >
                Email Salon
              </a>
              <button
                type="button"
                onClick={() => onScrollTo('hero')}
                className="text-left text-[11px] uppercase tracking-[0.14em] text-[#F4F2EE]/55 hover:text-[#F4F2EE] transition-colors cursor-pointer w-fit"
              >
                Back to Top
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.16em] text-[#F4F2EE]/40">
            <p>&copy; {new Date().getFullYear()} Maison Sélène Paris</p>
            <p>Haute Couture &middot; Sur Mesure</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
