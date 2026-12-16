import { type FormEvent } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { StorefrontPhoto } from './StorefrontPhoto';
import { STORE_INFO } from '../data/store';
import { getGeneralOrderUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export function HeroSection({
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
}: HeroSectionProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      id="home"
      className="border-b border-[#DEDAD1] bg-[#FAF9F6] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="hero-stagger-1 mb-6 flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C9232B]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#77746E]">
                Pithampur, Madhya Pradesh — Local Pharmacy
              </span>
            </div>

            <h1 className="hero-stagger-2 font-serif text-[clamp(2.85rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#20201E]">
              Your Health.
              <br />
              <span className="italic text-[#244B3D]">Our Priority.</span>
            </h1>

            <p className="hero-stagger-3 mt-7 max-w-xl text-base leading-[1.7] text-[#77746E] sm:text-[17px]">
              Your neighbourhood medical store for allopathic, ayurvedic and
              homeopathic medicines. Quality healthcare essentials at affordable
              prices, right here in Pithampur.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger-3 mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getGeneralOrderUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#C9232B] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-all hover:bg-[#a91c23] active:scale-[0.98]"
              >
                <span>Order Medicines</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 border border-[#DEDAD1] bg-white px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#20201E] transition-colors hover:border-[#20201E] active:scale-[0.98]"
              >
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Prominent Medicine Search Input */}
            <div className="hero-stagger-4 mt-11 max-w-xl border-t border-[#DEDAD1] pt-8">
              <label
                htmlFor="hero-medicine-search"
                className="mb-3 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#77746E]"
              >
                Medicine Enquiry &amp; Search
              </label>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col border border-[#DEDAD1] bg-white transition-colors focus-within:border-[#20201E] sm:flex-row"
              >
                <div className="flex flex-1 items-center gap-3 px-4 py-3.5">
                  <Search
                    className="h-4 w-4 shrink-0 text-[#77746E]"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-medicine-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange(e.target.value)}
                    placeholder="Search medicines, brands or generic names..."
                    className="w-full bg-transparent text-sm text-[#20201E] placeholder:text-[#77746E]/80 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="border-t border-[#DEDAD1] bg-[#20201E] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#244B3D] active:scale-[0.99] sm:border-t-0 sm:border-l"
                >
                  Find / Request
                </button>
              </form>

              <p className="mt-3 text-xs text-[#77746E]">
                Can&apos;t find your medicine?{' '}
                <a
                  href={getGeneralOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium text-[#244B3D]"
                >
                  Send us a WhatsApp enquiry.
                </a>
              </p>
            </div>
          </div>

          {/* Right Owner Portrait Column */}
          <div className="hero-stagger-3 lg:col-span-5">
            <StorefrontPhoto
              src={STORE_INFO.ownerPortraitImage}
              alt={`${STORE_INFO.owner}, owner of ${STORE_INFO.name} in Pithampur`}
              objectPositionClass="object-top"
              priority
              aspectClass="aspect-[4/5]"
              caption={`${STORE_INFO.owner} — ${STORE_INFO.name}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
