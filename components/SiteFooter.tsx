import Link from 'next/link';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  type DeviceEdition,
  type PageSlug,
  YOUTUBE_CHANNEL_URL,
  buildEditionHref,
} from '@/lib/site-data';
import { DeviceVersionSwitcher } from '@/components/DeviceVersionSwitcher';

interface SiteFooterProps {
  edition: DeviceEdition;
  basePath?: string;
  switcherEdition?: DeviceEdition | 'auto';
  pageSlug?: PageSlug;
}

export function SiteFooter({
  edition,
  basePath = '',
  switcherEdition = 'auto',
  pageSlug = 'home',
}: SiteFooterProps) {
  const homeHref = buildEditionHref(basePath, '/#top');
  const contactHref = buildEditionHref(basePath, '/contact');

  if (edition === 'mobile') {
    return (
      <footer className="bg-surface-container-low border-t border-outline-variant px-4 py-6 flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Link
            href={homeHref}
            className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface"
          >
            Astrology with Anjan
          </Link>
          <p className="text-[14px] leading-[22px] text-on-surface-variant">
            Jyotish Ratna • Jyotirvid • B.Sc (Calcutta University) • Chinsurah &amp; Hind Motor
          </p>
        </div>
        <div className="pt-2 border-t border-outline-variant">
          <DeviceVersionSwitcher
            currentEdition={switcherEdition}
            pageSlug={pageSlug}
            variant="footer"
          />
        </div>
      </footer>
    );
  }

  const containerWidth = edition === 'tablet' ? 'max-w-4xl px-5' : 'max-w-6xl px-6';

  return (
    <footer className="bg-surface-container-low border-t border-outline-variant py-8">
      <div className={`${containerWidth} mx-auto flex flex-col gap-5`}>
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <Link
              href={homeHref}
              className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface hover:text-primary transition-colors"
            >
              Astrology with Anjan
            </Link>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Jyotish Ratna • Jyotirvid • B.Sc (Calcutta University) • Gayetri Ashram Shantikunj Haridwar
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={contactHref}
              className="text-[14px] leading-[22px] text-on-surface-variant hover:text-primary transition-colors"
            >
              Chinsurah &amp; Hind Motor
            </Link>
            <a
              href={CONTACT_PHONE_HREF}
              className="font-mono text-[14px] leading-[20px] font-medium text-primary hover:text-primary-container tabular-nums"
            >
              {CONTACT_PHONE_DISPLAY}
            </a>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] leading-[20px] font-medium text-on-surface hover:text-primary transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
          <DeviceVersionSwitcher
            currentEdition={switcherEdition}
            pageSlug={pageSlug}
            variant="footer"
          />
          <span className="text-[12px] leading-[16px] text-on-surface-variant">
            Viewing {edition === 'tablet' ? 'Tablet' : 'Desktop'} layout
          </span>
        </div>
      </div>
    </footer>
  );
}
