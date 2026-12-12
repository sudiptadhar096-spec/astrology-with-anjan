import type { Metadata } from 'next';
import { ResponsiveEditionView } from '@/components/views/ResponsiveEditionView';

export const metadata: Metadata = {
  title: 'Contact & Location — Astrology with Anjan',
  description:
    'Visit Anjan (Jyotish Ratna, Jyotirvid) at Chinsurah or Hind Motor chambers, or connect directly on WhatsApp and phone.',
};

export default function ContactPage() {
  return <ResponsiveEditionView pageSlug="contact" />;
}
