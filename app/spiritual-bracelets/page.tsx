import type { Metadata } from 'next';
import { ResponsiveEditionView } from '@/components/views/ResponsiveEditionView';

export const metadata: Metadata = {
  title: 'Spiritual Bracelets — Astrology with Anjan',
  description:
    'Hand-selected Rudraksha, Pyrite, Tiger Eye, and Seven Chakra bracelets cleansed and energized for daily planetary support.',
};

export default function SpiritualBraceletsPage() {
  return <ResponsiveEditionView pageSlug="spiritual-bracelets" />;
}
