import { STORE_INFO } from '../data/store';
import { Reveal } from './Reveal';
import { StorefrontPhoto } from './StorefrontPhoto';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#DEDAD1] bg-[#FAF9F6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Storefront Photograph */}
            <div className="lg:col-span-6">
              <StorefrontPhoto
                aspectClass="aspect-[4/3]"
                caption={`${STORE_INFO.owner} at ${STORE_INFO.name}, Pithampur`}
              />
            </div>

            {/* Editorial Story */}
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9232B]">
                Meet the Store
              </span>

              <h2 className="mt-3 font-serif text-[clamp(2.15rem,4vw,3.35rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#20201E]">
                Your local healthcare destination in Pithampur.
              </h2>

              <p className="mt-6 text-base leading-[1.75] text-[#77746E]">
                Led by <strong className="font-medium text-[#20201E]">{STORE_INFO.owner}</strong>,{' '}
                {STORE_INFO.name} is a neighbourhood pharmacy serving families and
                residents in Pithampur, Madhya Pradesh. Located at{' '}
                {STORE_INFO.fullAddress}
              </p>

              <p className="mt-4 text-base leading-[1.75] text-[#77746E]">
                Whether you need regular blood pressure, diabetes, or thyroid
                medicines, everyday allopathic prescriptions, ayurvedic and
                homeopathic remedies, or skin and hair care essentials, we focus
                on honest guidance, affordable pricing, and attentive service.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#DEDAD1] pt-7 sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77746E]">
                    Store Owner
                  </span>
                  <p className="mt-1.5 font-serif text-xl text-[#20201E]">
                    {STORE_INFO.owner}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#77746E]">
                    Dispensing Standard
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#20201E]/85">
                    Prescription medicines undergo pharmacist verification before
                    dispensing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
