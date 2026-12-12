import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { DeviceEdition } from '@/lib/site-data';
import { ForcedEditionFrame } from '@/components/ForcedEditionFrame';
import { DesktopHomeView } from '@/components/views/DesktopViews';
import { TabletHomeView } from '@/components/views/TabletViews';
import { MobileHomeView } from '@/components/views/MobileViews';

const VALID_EDITIONS: DeviceEdition[] = ['desktop', 'tablet', 'mobile'];

function isValidEdition(value: string): value is DeviceEdition {
  return VALID_EDITIONS.includes(value as DeviceEdition);
}

export function generateStaticParams() {
  return VALID_EDITIONS.map((edition) => ({ edition }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ edition: string }>;
}): Promise<Metadata> {
  const { edition } = await params;
  if (!isValidEdition(edition)) return {};
  const label = edition.charAt(0).toUpperCase() + edition.slice(1);
  return {
    title: `Astrology with Anjan (${label} Edition)`,
    description: `${label} layout edition of Astrology with Anjan — Vedic Astrologer & Spiritual Guide.`,
  };
}

export default async function EditionHomePage({
  params,
}: {
  params: Promise<{ edition: string }>;
}) {
  const { edition } = await params;
  if (!isValidEdition(edition)) {
    notFound();
  }

  const basePath = `/${edition}`;

  return (
    <ForcedEditionFrame edition={edition} pageSlug="home">
      {edition === 'desktop' && (
        <DesktopHomeView basePath={basePath} switcherEdition="desktop" />
      )}
      {edition === 'tablet' && (
        <TabletHomeView basePath={basePath} switcherEdition="tablet" />
      )}
      {edition === 'mobile' && (
        <MobileHomeView basePath={basePath} switcherEdition="mobile" />
      )}
    </ForcedEditionFrame>
  );
}
