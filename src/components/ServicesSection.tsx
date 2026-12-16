import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/store';
import { getGeneralOrderUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[#DEDAD1] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9232B]">
                  Our Services
                </span>
                <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.5vw,3.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#20201E]">
                  Thoughtful pharmacy care, tailored to everyday needs.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#77746E]">
                  From routine prescriptions and chronic care refills to
                  ayurvedic, homeopathic, and skin &amp; hair care essentials—we
                  focus on reliable availability and affordable pricing.
                </p>

                {/* Highlighted Special Order Box */}
                <div className="mt-10 border border-[#DEDAD1] bg-white p-6 sm:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#244B3D]">
                    Special Requests
                  </span>
                  <p className="mt-3 font-serif text-xl leading-snug text-[#20201E]">
                    Looking for something specific? We can help you enquire about
                    medicines that are not currently available in-store.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 bg-[#20201E] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#244B3D] active:scale-[0.98]"
                    >
                      <span>Contact Store</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={getGeneralOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#DEDAD1] bg-[#FAF9F6] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#20201E] transition-colors hover:border-[#20201E]"
                    >
                      <span>WhatsApp Enquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Services Editorial List */}
          <div className="lg:col-span-7">
            <div className="border-b border-[#DEDAD1]">
              {SERVICES.map((service) => (
                <Reveal key={service.index}>
                  <div className="grid grid-cols-1 gap-3 border-t border-[#DEDAD1] py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <div className="flex items-baseline gap-4 sm:col-span-5">
                      <span className="font-mono text-xs text-[#77746E]">
                        {service.index}
                      </span>
                      <h3 className="font-serif text-2xl font-normal text-[#20201E]">
                        {service.title}
                      </h3>
                    </div>

                    <div className="sm:col-span-5">
                      <p className="text-sm leading-relaxed text-[#77746E]">
                        {service.description}
                      </p>
                    </div>

                    <div className="sm:col-span-2 sm:text-right">
                      <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-[#244B3D]">
                        {service.tag}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
