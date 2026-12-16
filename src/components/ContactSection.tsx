import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/store';
import { getGeneralOrderUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-b border-[#DEDAD1] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9232B]">
                Visit or Reach Us
              </span>
              <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#20201E]">
                Direct access to the store.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#77746E]">
                Call or message us on WhatsApp to confirm medicine availability,
                check pricing, or arrange your order before visiting.
              </p>
            </div>

            {/* Right Practical Details & Actions */}
            <div className="lg:col-span-7">
              <div className="border border-[#DEDAD1] bg-[#FAF9F6] p-7 sm:p-10">
                <div className="grid grid-cols-1 gap-8 border-b border-[#DEDAD1] pb-8 sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77746E]">
                      Store Address
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-[#20201E]">
                      {STORE_INFO.name}
                    </h3>
                    <address className="mt-2 not-italic text-sm leading-relaxed text-[#77746E]">
                      <a
                        href={STORE_INFO.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#20201E] hover:underline"
                      >
                        {STORE_INFO.addressLine1}
                        <br />
                        {STORE_INFO.addressLine2}
                        <br />
                        {STORE_INFO.addressLine3}
                      </a>
                    </address>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77746E]">
                      Phone, WhatsApp &amp; Social
                    </span>
                    <a
                      href={STORE_INFO.phoneHref}
                      className="mt-2 block font-serif text-2xl text-[#20201E] transition-colors hover:text-[#C9232B]"
                    >
                      {STORE_INFO.phoneDisplay}
                    </a>
                    <a
                      href={STORE_INFO.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs text-[#244B3D] transition-colors hover:text-[#C9232B]"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="link-underline">@jugalkishorebodiyaoffical</span>
                    </a>
                    <p className="mt-2 text-xs leading-relaxed text-[#77746E]">
                      Availability and prices are confirmed directly by the
                      store.
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={STORE_INFO.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 border border-[#20201E] bg-[#20201E] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#244B3D] active:scale-[0.98] sm:flex-initial"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={getGeneralOrderUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#C9232B] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a91c23] active:scale-[0.98] sm:flex-initial"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>

                  <a
                    href={STORE_INFO.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#DEDAD1] bg-white px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[#20201E] transition-colors hover:border-[#20201E] active:scale-[0.98] sm:w-auto"
                  >
                    <MapPin className="h-4 w-4 text-[#244B3D]" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
