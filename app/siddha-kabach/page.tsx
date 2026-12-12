import type { Metadata } from 'next';
import { ResponsiveEditionView } from '@/components/views/ResponsiveEditionView';

export const metadata: Metadata = {
  title: 'Siddha Kabach — Astrology with Anjan',
  description:
    'Individually prepared and mantra-energized Vedic Siddha Kabach following Gayetri Ashram Shantikunj Haridwar traditions.',
};

export default function SiddhaKabachPage() {
  return <ResponsiveEditionView pageSlug="siddha-kabach" />;
}
