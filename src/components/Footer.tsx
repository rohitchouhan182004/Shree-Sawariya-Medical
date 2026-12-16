import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { DEVELOPER_INFO, MEDICINE_CATEGORIES, STORE_INFO } from '../data/store';
import { getCategoryEnquiryUrl, getGeneralOrderUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAF9F6] pt-16 pb-10 text-[#20201E]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-[#DEDAD1] pb-12 md:grid-cols-12">
          {/* Store Identity */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl text-[#20201E]">
              {STORE_INFO.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#77746E]">
              <a
                href={STORE_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#20201E] hover:underline"
              >
                {STORE_INFO.fullAddress}
              </a>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#20201E]">
              <a
                href={STORE_INFO.phoneHref}
                className="link-underline hover:text-[#C9232B]"
              >
                {STORE_INFO.phoneDisplay}
              </a>
              <a
                href={STORE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${STORE_INFO.name} on Instagram`}
                className="inline-flex items-center gap-1.5 text-[#244B3D] transition-colors hover:text-[#C9232B]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="link-underline">Instagram</span>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
              Medicine Categories
            </span>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {MEDICINE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={getCategoryEnquiryUrl(cat.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-[#20201E]/85 hover:text-[#C9232B]"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Ordering */}
          <div className="md:col-span-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#77746E]">
              WhatsApp Ordering
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[#77746E]">
              Enquire about medicine availability, share your prescription, or
              request specific items directly on WhatsApp.
            </p>
            <a
              href={getGeneralOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#C9232B] hover:text-[#20201E]"
            >
              <span>Order on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#77746E] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STORE_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Prescription medicines require pharmacist verification before
            dispensing.
          </p>
        </div>

        {/* Subtle Website Developer Credit */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-[#DEDAD1]/70 pt-5 text-[11px] text-[#77746E] sm:flex-row sm:items-center">
          <div>
            <p className="text-[#20201E]/80">
              Website designed &amp; developed by{' '}
              <a
                href={DEVELOPER_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-medium text-[#20201E] hover:text-[#244B3D]"
              >
                {DEVELOPER_INFO.name}
              </a>
            </p>
            <p className="mt-0.5 text-[#77746E]">{DEVELOPER_INFO.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px]">
            <a
              href={DEVELOPER_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#20201E]/80 transition-colors hover:text-[#244B3D]"
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              <span>{DEVELOPER_INFO.whatsappDisplay}</span>
            </a>
            <span className="text-[#DEDAD1]" aria-hidden="true">
              /
            </span>
            <a
              href={DEVELOPER_INFO.emailHref}
              className="inline-flex items-center gap-1.5 text-[#20201E]/80 transition-colors hover:text-[#244B3D]"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              <span>{DEVELOPER_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
