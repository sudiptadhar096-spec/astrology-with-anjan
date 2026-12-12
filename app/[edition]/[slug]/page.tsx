import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  type DeviceEdition,
  REMEDY_PAGES,
} from '@/lib/site-data';
import { ForcedEditionFrame } from '@/components/ForcedEditionFrame';
import {
  DesktopContactView,
  DesktopRemedyView,
} from '@/components/views/DesktopViews';
import {
  TabletContactView,
  TabletRemedyView,
} from '@/components/views/TabletViews';
import {
  MobileContactView,
  MobileRemedyView,
} from '@/components/views/MobileViews';

const VALID_EDITIONS: DeviceEdition[] = ['desktop', 'tablet', 'mobile'];
const VALID_SLUGS = [
  'contact',
  'siddha-kabach',
  'spiritual-bracelets',
  'certified-gems',
] as const;

type SubSlug = (typeof VALID_SLUGS)[number];

function isValidEdition(value: string): value is DeviceEdition {
  return VALID_EDITIONS.includes(value as DeviceEdition);
}

function isValidSlug(value: string): value is SubSlug {
  return (VALID_SLUGS as readonly string[]).includes(value);
}

export function generateStaticParams() {
  return VALID_EDITIONS.flatMap((edition) =>
    VALID_SLUGS.map((slug) => ({ edition, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ edition: string; slug: string }>;
}): Promise<Metadata> {
  const { edition, slug } = await params;
  if (!isValidEdition(edition) || !isValidSlug(slug)) return {};

  const editionLabel = edition.charAt(0).toUpperCase() + edition.slice(1);
  if (slug === 'contact') {
    return {
      title: `Contact & Location (${editionLabel}) — Astrology with Anjan`,
    };
  }
  return {
    title: `${REMEDY_PAGES[slug].title} (${editionLabel}) — Astrology with Anjan`,
  };
}

export default async function EditionSubPage({
  params,
}: {
  params: Promise<{ edition: string; slug: string }>;
}) {
  const { edition, slug } = await params;
  if (!isValidEdition(edition) || !isValidSlug(slug)) {
    notFound();
  }

  const basePath = `/${edition}`;

  if (slug === 'contact') {
    return (
      <ForcedEditionFrame edition={edition} pageSlug="contact">
        {edition === 'desktop' && (
          <DesktopContactView basePath={basePath} switcherEdition="desktop" />
        )}
        {edition === 'tablet' && (
          <TabletContactView basePath={basePath} switcherEdition="tablet" />
        )}
        {edition === 'mobile' && (
          <MobileContactView basePath={basePath} switcherEdition="mobile" />
        )}
      </ForcedEditionFrame>
    );
  }

  const content = REMEDY_PAGES[slug];

  return (
    <ForcedEditionFrame edition={edition} pageSlug={slug}>
      {edition === 'desktop' && (
        <DesktopRemedyView
          content={content}
          basePath={basePath}
          switcherEdition="desktop"
        />
      )}
      {edition === 'tablet' && (
        <TabletRemedyView
          content={content}
          basePath={basePath}
          switcherEdition="tablet"
        />
      )}
      {edition === 'mobile' && (
        <MobileRemedyView
          content={content}
          basePath={basePath}
          switcherEdition="mobile"
        />
      )}
    </ForcedEditionFrame>
  );
}
