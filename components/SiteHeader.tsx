'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Sun, Phone, Menu, X } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  type DeviceEdition,
  buildEditionHref,
  buildWhatsAppUrl,
} from '@/lib/site-data';

type ActiveSection = 'home' | 'remedies' | 'chambers';

interface SiteHeaderProps {
  activeSection?: ActiveSection;
  edition: DeviceEdition;
  basePath?: string;
  bookAnchor?: string;
}

export function SiteHeader({
  activeSection = 'home',
  edition,
  basePath = '',
  bookAnchor = '/#book-consultation',
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const homeHref = buildEditionHref(basePath, '/#top');
  const lineageHref = buildEditionHref(basePath, '/#lineage');
  const remediesHref = buildEditionHref(basePath, '/#remedies');
  const youtubeHref = buildEditionHref(basePath, '/#youtube');
  const chambersHref = buildEditionHref(basePath, '/contact');
  const bookHref = buildEditionHref(basePath, bookAnchor);

  const navLinkClass = (isActive: boolean) =>
    `text-[14px] leading-[20px] tracking-[0.2px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ease-out ${
      isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
    }`;

  if (edition === 'mobile') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="px-4 py-2 flex items-center justify-between gap-2">
          <Link
            href={homeHref}
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
          >
            <Sun className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
              Astrology with Anjan
            </span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-[8px] bg-primary text-on-primary text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0"
            >
              Book
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-outline-variant bg-surface-container-lowest text-on-surface transition-transform duration-150 ease-out active:scale-[0.98] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-outline-variant bg-surface-container-low px-4 py-4 flex flex-col gap-2"
          >
            <Link
              href={lineageHref}
              onClick={() => setMobileOpen(false)}
              className="text-[14px] leading-[20px] font-medium text-on-surface py-1.5 hover:text-primary"
            >
              Credentials &amp; Lineage
            </Link>
            <Link
              href={remediesHref}
              onClick={() => setMobileOpen(false)}
              className={`text-[14px] leading-[20px] font-medium py-1.5 ${
                activeSection === 'remedies' ? 'text-primary' : 'text-on-surface hover:text-primary'
              }`}
            >
              Kabach, Bracelets &amp; Gems
            </Link>
            <Link
              href={youtubeHref}
              onClick={() => setMobileOpen(false)}
              className="text-[14px] leading-[20px] font-medium text-on-surface py-1.5 hover:text-primary"
            >
              YouTube Readings
            </Link>
            <Link
              href={chambersHref}
              onClick={() => setMobileOpen(false)}
              className={`text-[14px] leading-[20px] font-medium py-1.5 ${
                activeSection === 'chambers' ? 'text-primary' : 'text-on-surface hover:text-primary'
              }`}
            >
              Chinsurah &amp; Hind Motor
            </Link>
          </nav>
        )}
      </header>
    );
  }

  if (edition === 'tablet') {
    return (
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <Link
            href={homeHref}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
          >
            <Sun className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
              Astrology with Anjan
            </span>
          </Link>

          <nav aria-label="Tablet navigation" className="flex items-center gap-4">
            <Link href={lineageHref} className={navLinkClass(false)}>
              Lineage
            </Link>
            <Link href={remediesHref} className={navLinkClass(activeSection === 'remedies')}>
              Remedies
            </Link>
            <Link href={youtubeHref} className={navLinkClass(false)}>
              YouTube
            </Link>
            <Link href={chambersHref} className={navLinkClass(activeSection === 'chambers')}>
              Chambers
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={bookHref}
              className="inline-flex items-center justify-center px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0 text-[13px] leading-[18px] font-medium"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <Link
          href={homeHref}
          className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
        >
          <Sun className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
            Astrology with Anjan
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6">
          <Link href={lineageHref} className={navLinkClass(false)}>
            Lineage
          </Link>
          <Link href={remediesHref} className={navLinkClass(activeSection === 'remedies')}>
            Remedies
          </Link>
          <Link href={youtubeHref} className={navLinkClass(false)}>
            YouTube
          </Link>
          <Link href={chambersHref} className={navLinkClass(activeSection === 'chambers')}>
            Chambers
          </Link>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={CONTACT_PHONE_HREF}
            className="inline-flex items-center gap-1.5 font-mono text-[14px] leading-[20px] font-medium text-on-surface hover:text-primary transition-colors duration-150 ease-out tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            <span>{CONTACT_PHONE_DISPLAY}</span>
          </a>

          <Link
            href={bookHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
              Book Consultation
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
