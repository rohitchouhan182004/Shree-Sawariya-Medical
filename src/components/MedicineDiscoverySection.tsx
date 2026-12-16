import { useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageCircle, Search, ShieldCheck } from 'lucide-react';
import { MEDICINE_CATEGORIES, STORE_INFO } from '../data/store';
import {
  getCategoryEnquiryUrl,
  getMedicineRequestUrl,
} from '../utils/whatsapp';
import { Reveal } from './Reveal';

interface MedicineDiscoverySectionProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
}

export function MedicineDiscoverySection({
  searchQuery,
  onSearchQueryChange,
}: MedicineDiscoverySectionProps) {
  const [quantity, setQuantity] = useState('');

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const matchingCategories = trimmedQuery
    ? MEDICINE_CATEGORIES.filter(
        (cat) =>
          cat.name.toLowerCase().includes(normalizedQuery) ||
          cat.subtitle.toLowerCase().includes(normalizedQuery) ||
          cat.description.toLowerCase().includes(normalizedQuery) ||
          (normalizedQuery.includes('sugar') && cat.id === 'bp-diabetes') ||
          (normalizedQuery.includes('pressure') && cat.id === 'bp-diabetes')
      )
    : [];

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    window.open(
      getMedicineRequestUrl(trimmedQuery, quantity),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="medicines"
      className="border-b border-[#DEDAD1] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9232B]">
                Medicine Index
              </span>
              <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.05] tracking-[-0.025em] text-[#20201E]">
                Everything you need,
                <br />
                under one roof.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-sm leading-relaxed text-[#77746E] sm:text-base">
                Select a category below to enquire directly via WhatsApp. All
                medicine availability and pricing are confirmed by{' '}
                {STORE_INFO.name}, and prescription medicines undergo pharmacist
                verification before dispensing.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Editorial Horizontal Index Rows */}
        <div className="border-b border-[#DEDAD1]">
          {MEDICINE_CATEGORIES.map((category) => (
            <Reveal key={category.id}>
              <a
                href={getCategoryEnquiryUrl(category.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-baseline gap-4 border-t border-[#DEDAD1] py-7 transition-colors hover:bg-white/70 sm:py-8 lg:grid-cols-12 lg:gap-8 lg:px-4"
              >
                <div className="flex items-baseline gap-5 lg:col-span-4">
                  <span className="font-mono text-xs text-[#77746E] transition-colors group-hover:text-[#C9232B]">
                    {category.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#20201E] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                      {category.name}
                    </h3>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-[#77746E]">
                      {category.subtitle}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#20201E]/80">
                    {category.description}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#77746E]">
                    {category.note}
                  </p>
                </div>

                <div className="flex items-center justify-between lg:col-span-3 lg:justify-end">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#244B3D] transition-colors group-hover:text-[#C9232B]">
                    <span>Enquire on WhatsApp</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Section E: Medicine Search & Request Experience */}
        <Reveal>
          <div
            id="medicine-search"
            className="mt-16 border border-[#DEDAD1] bg-white p-6 sm:p-10 lg:mt-20 lg:p-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#244B3D]">
                  Direct Medicine Request
                </span>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-[#20201E] sm:text-3xl">
                  Search or request a specific medicine
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#77746E]">
                  Enter a medicine name, brand, or salt/generic name to send a
                  direct availability and price enquiry to our store on
                  WhatsApp.
                </p>

                <div className="mt-6 flex items-start gap-3 border-t border-[#DEDAD1] pt-5 text-xs leading-relaxed text-[#77746E]">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#244B3D]"
                    aria-hidden="true"
                  />
                  <span>
                    We do not display unverified stock or automated substitute
                    suggestions. Generic equivalents and prescription items are
                    verified by a qualified pharmacist at the store.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleSearchSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-8">
                      <label
                        htmlFor="catalog-medicine-input"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#77746E]"
                      >
                        Medicine, Brand or Generic Name
                      </label>
                      <div className="flex items-center gap-3 border border-[#DEDAD1] bg-[#FAF9F6] px-4 py-3 focus-within:border-[#20201E]">
                        <Search
                          className="h-4 w-4 shrink-0 text-[#77746E]"
                          aria-hidden="true"
                        />
                        <input
                          id="catalog-medicine-input"
                          type="text"
                          value={searchQuery}
                          onChange={(e) => onSearchQueryChange(e.target.value)}
                          placeholder="e.g. Dolo 650, Telma 40, Thyronorm 50mcg..."
                          className="w-full bg-transparent text-sm text-[#20201E] placeholder:text-[#77746E]/80 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-4">
                      <label
                        htmlFor="catalog-quantity-input"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#77746E]"
                      >
                        Quantity (Optional)
                      </label>
                      <input
                        id="catalog-quantity-input"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g. 1 strip"
                        className="w-full border border-[#DEDAD1] bg-[#FAF9F6] px-4 py-3 text-sm text-[#20201E] placeholder:text-[#77746E]/80 focus:border-[#20201E] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Honest Search Output Area */}
                  {trimmedQuery ? (
                    <div className="border border-[#DEDAD1] bg-[#FAF9F6] p-5">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#77746E]">
                            Enquiry Ready
                          </span>
                          <p className="mt-1 font-serif text-xl text-[#20201E]">
                            &ldquo;{trimmedQuery}&rdquo;
                            {quantity.trim() && (
                              <span className="ml-2 font-mono text-xs text-[#77746E]">
                                × {quantity.trim()}
                              </span>
                            )}
                          </p>
                          <p className="mt-1 text-xs text-[#77746E]">
                            Live inventory and pricing are confirmed directly by{' '}
                            {STORE_INFO.name}.
                          </p>
                        </div>

                        <button
                          type="submit"
                          className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#C9232B] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a91c23] active:scale-[0.98]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Request this medicine</span>
                        </button>
                      </div>

                      {matchingCategories.length > 0 && (
                        <div className="mt-4 border-t border-[#DEDAD1] pt-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#77746E]">
                            Related Store Categories:
                          </span>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {matchingCategories.map((cat) => (
                              <a
                                key={cat.id}
                                href={getCategoryEnquiryUrl(cat.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 border border-[#DEDAD1] bg-white px-3 py-1.5 font-mono text-[11px] text-[#20201E] transition-colors hover:border-[#244B3D] hover:text-[#244B3D]"
                              >
                                <span>{cat.name}</span>
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-4 border border-dashed border-[#DEDAD1] px-5 py-4 text-xs text-[#77746E]">
                      <span>
                        Type any medicine, brand, or salt name above to prepare
                        a WhatsApp request.
                      </span>
                      <button
                        type="submit"
                        disabled
                        className="cursor-not-allowed border border-[#DEDAD1] bg-[#FAF9F6] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#77746E]/60"
                      >
                        Request this medicine
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
