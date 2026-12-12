import type { Metadata } from 'next';
import { ResponsiveEditionView } from '@/components/views/ResponsiveEditionView';

export const metadata: Metadata = {
  title: 'Certified Gems — Astrology with Anjan',
  description:
    'Lab-certified Pukhraj, Neelam, Moonga, and Panna matched to your ascendant and planetary dignity.',
};

export default function CertifiedGemsPage() {
  return <ResponsiveEditionView pageSlug="certified-gems" />;
}
