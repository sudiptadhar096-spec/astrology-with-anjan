import type { Metadata } from 'next';
import { Lora, Work_Sans, Roboto_Mono } from 'next/font/google';
import './globals.css';

const lora = Lora({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-work-sans',
  display: 'swap',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-roboto-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Astrology with Anjan — Vedic Astrologer & Spiritual Guide',
  description:
    'Classical Vedic astrology consultations, Janma Kundali analysis, Siddha Kabach, Spiritual Bracelets, and Certified Gems by Anjan (Jyotish Ratna, Jyotirvid).',
  openGraph: {
    title: 'Astrology with Anjan — Vedic Astrologer & Spiritual Guide',
    description:
      'Classical Vedic astrology consultations, Janma Kundali analysis, Siddha Kabach, Spiritual Bracelets, and Certified Gems by Anjan (Jyotish Ratna, Jyotirvid).',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astrology with Anjan — Vedic Astrologer & Spiritual Guide',
    description:
      'Classical Vedic astrology consultations, Janma Kundali analysis, Siddha Kabach, Spiritual Bracelets, and Certified Gems by Anjan (Jyotish Ratna, Jyotirvid).',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${workSans.variable} ${robotoMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
