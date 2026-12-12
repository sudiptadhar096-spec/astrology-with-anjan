import type { StaticImageData } from 'next/image';
import portraitFallback from '@/src/assets/images/anjan_astrologer_portrait_1797082233633.jpg.png';
import braceletFallback from '@/src/assets/images/spiritual_bracelets_collection_1797082233394.jpg';
import gemsFallback from '@/src/assets/images/certified_gems_navaratna_1797082234908.jpg';
import ytKundaliFallback from '@/src/assets/images/youtube_kundali_reading_1797082235380.jpg';
import ytHaridwarFallback from '@/src/assets/images/youtube_haridwar_lineage_1797082236017.jpg';

export type DeviceEdition = 'desktop' | 'tablet' | 'mobile';
export type PageSlug =
  | 'home'
  | 'contact'
  | 'siddha-kabach'
  | 'spiritual-bracelets'
  | 'certified-gems';

export const CONTACT_PHONE_DISPLAY = '+91 89104 44987';
export const CONTACT_PHONE_HREF = 'tel:+918910444987';
export const WHATSAPP_BASE = 'https://wa.me/918910444987';
export const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@astrologywithanjan?si=8FRugqX8awS5j847';

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function buildEditionHref(basePath: string, path: string): string {
  const cleanBase = basePath.replace(/\/+$/, '');
  if (!cleanBase) return path;
  if (path === '/' || path === '') return cleanBase;
  if (path.startsWith('/#')) return `${cleanBase}${path.slice(1)}`;
  return `${cleanBase}${path}`;
}

export const IMAGES = {
  portrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrDsTGy7LmhL1zqOP38mTk44EFTyAi6-0krF89cAb_lgzq5rsn0cQtBnrogQ2-UxAjJaJxJTM25gS4BxzCxWfPP6Y7BrzGHPZ5E4j9x07eqAcU61MFWm4erg6bp5oz8kDoHW9ekL1gJ3JPCeCtgPfA-g3O2jJ5FfCehPYWE37IG6TvU6epqFrlnOiBi9LYaTmdLWbDO3AnRBX-8Yohhc28HINFjYUGq9Pdh8nuMsQoDYvVY92qxmXPwPnV4',
  kabach:
    'https://lh3.googleusercontent.com/aida/ALJJyrBf228NKBqWb8Ahm1dari2JYMprIrBnB_w6Z1txwaWcKBca-SKBmYkRxrdXd8-tkpZEcYrAwxjOZYcQyM64B6w6rEzxp1KWfHhosLmKj2UELtlEk-JBKOMFy2LjbPg5XF-1qXPyHhmH2L6sIEDzM11vpX6EePxvXOeDeI1NC4FLky5cH74aRrx-RA2BSbyXHWXb_aZz5fTOe5vtU9Ub-OodUfZd8qhJWPky-pcxPgJqxfj_dQ7IIi02',
  bracelet:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmdlk1tVadfOBgAnmjuaLTv_jHA1Bp5OiCnWTPYawEOljcUy_tk8JvUocT81A4ayfDcvBXCSM8v1CTwfrosFdsuhNl6d5kwHHglXdR7AVc83RXqv_oiMtmj-7YpIMg6R4no88PqVfbx3R7K4ZJntrmFIeug-2tcyXtwNV_V7BHCQB9bjutdGFfIbvJ6uU2IAtMEbXX1IoK1eUcDPlG-yR5hO5fv6Nanh9II3T_UtO0ip1LO8u449cBRA',
  gems:
    'https://lh3.googleusercontent.com/aida/ALJJyrChjxIWaOTTykjDzsuHRnLtCow5mCbflaxjs6zBZ3vxkjqo2HK97G3bNYNMMSGo5OuJ1Gfpx3gg7QJjEuaG0srNiw5ZQXbI9FqTlMJnVPE84hl_mPm8lHfCmYyQl33RII-Q8jhDkDoS7N36W6LydgztPJDBWNyPuZ7dNPlF_1bkWk3qcbme788mj1EbHdOezV4dgZ6MCy9sJ0IJ9qiSmBLWiuKjqyehVopUP4_YwJDQOa6H1iH8',
  ytKundali:
    'https://lh3.googleusercontent.com/aida/ALJJyrCzrQHtoPMwZRQDa2r77cwFfRLpdG_jWt-9rQvDTOHXGvag9dSs4yvQYQJ3rXGAXSq6PmBsCdxIPqpPfzemvwC_F6VO4NYi4RFP8USPCs7tUK_ReSpN8GUz5QnSL8zfFlz9oihV7LWr0O7Skm3KuNbPQEbzPqiDpA2s-84YnL-HHwCPfdWWUCi6hzAUWd0WVbxUEhrSAe58T6N8P2RJ6k-rzMYUu2ZK_XN0yH0mOU_nJGhC-ZcwPlQFyAxQ0Q',
  ytHaridwar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCUUdGDV7SJhvqWjjk5xGn1GZIB1DqDgdSWozbOWyWrRnfvcRS6GlODQOVr4Oqb2yRGok_f84mvsVW73YQeIRjfJ8Jrk27RJ-EoK4WD15EZk8RO34hkvuatE6h0eyktpO1YvP3CNOwYQi1ISf-Uff01iZfWC4SXyHwPJl7XcnUxLTtUqPhC2ybAn6vBemGrcITVW6Vz5hWrC71C0vXY85Fw4EZF1ARIXwY2_jMI7zhJj8lzg3wP52swT2KtKjg',
} as const;

export const FALLBACK_IMAGES: Record<
  Exclude<keyof typeof IMAGES, 'kabach'>,
  StaticImageData
> = {
  portrait: portraitFallback,
  bracelet: braceletFallback,
  gems: gemsFallback,
  ytKundali: ytKundaliFallback,
  ytHaridwar: ytHaridwarFallback,
};

export interface RemedyItem {
  kicker: string;
  title: string;
  description: string;
  whatsappText: string;
}

export interface RemedyPageContent {
  slug: 'siddha-kabach' | 'spiritual-bracelets' | 'certified-gems';
  title: string;
  badges: [string, string];
  summary: string;
  orderWhatsappText: string;
  imageUrl: string;
  imageAlt: string;
  fallbackImage?: StaticImageData;
  fallbackLabel?: string;
  fallbackSubtitle?: string;
  sectionKicker: string;
  sectionHeading: string;
  items: RemedyItem[];
  otherLinks: Array<{
    href: string;
    label: string;
  }>;
}

export const REMEDY_PAGES: Record<
  'siddha-kabach' | 'spiritual-bracelets' | 'certified-gems',
  RemedyPageContent
> = {
  'siddha-kabach': {
    slug: 'siddha-kabach',
    title: 'Siddha Kabach',
    badges: ['Protective Talisman', 'Vedic Consecration'],
    summary:
      'Each Kabach is individually prepared and energized with Vedic mantras following Gayetri Ashram Shantikunj Haridwar traditions, tailored strictly to your Janma Kundali and current Dasha period.',
    orderWhatsappText:
      'Namaskar Anjan Ji, I would like to order a Siddha Kabach after chart review.',
    imageUrl: IMAGES.kabach,
    imageAlt: 'Consecrated Siddha Kabach talisman',
    fallbackLabel: 'Siddha Navagraha Kabach',
    fallbackSubtitle: 'Consecrated Vedic Talisman · Shantikunj Haridwar Tradition',
    sectionKicker: 'Custom Preparations',
    sectionHeading: 'Available Kabach Types',
    items: [
      {
        kicker: 'Planetary Balance',
        title: 'Navagraha Shanti Kabach',
        description:
          'Harmonizes all nine planetary influences during challenging Mahadasha or Antardasha transitions.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Navagraha Shanti Kabach.',
      },
      {
        kicker: 'Health & Peace',
        title: 'Surya-Chandra Kabach',
        description:
          'Supports mental steadiness, confidence, and vitality when Sun or Moon is afflicted in the chart.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Surya-Chandra Raksha Kabach.',
      },
      {
        kicker: 'Dosha Nivaran',
        title: 'Mangal-Shani Kabach',
        description:
          'Traditional remedial protection for Sade Sati, Manglik Dosha, and career obstacles.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Mangal-Shani Nivaran Kabach.',
      },
    ],
    otherLinks: [
      { href: '/spiritual-bracelets', label: 'Spiritual Bracelets' },
      { href: '/certified-gems', label: 'Certified Gems' },
    ],
  },
  'spiritual-bracelets': {
    slug: 'spiritual-bracelets',
    title: 'Spiritual Bracelets',
    badges: ['Daily Energy', 'Natural Rudraksha & Crystals'],
    summary:
      'Hand-selected Rudraksha, Pyrite, Tiger Eye, and Seven Chakra bracelets cleansed and energized for focus, emotional steadiness, and daily planetary support.',
    orderWhatsappText: 'Namaskar Anjan Ji, I would like to order a Spiritual Bracelet.',
    imageUrl: IMAGES.bracelet,
    imageAlt: 'Authentic Rudraksha and natural crystal spiritual bracelets',
    fallbackImage: FALLBACK_IMAGES.bracelet,
    sectionKicker: 'Energized Strands',
    sectionHeading: 'Popular Bracelet Selections',
    items: [
      {
        kicker: 'Sacred Bead',
        title: '5-Mukhi Rudraksha',
        description:
          'Authentic Nepal-origin beads supporting calm concentration, meditation, and Jupiter balance.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about 5-Mukhi Rudraksha Bracelet.',
      },
      {
        kicker: 'Focus & Enterprise',
        title: 'Pyrite & Tiger Eye',
        description:
          'Natural mineral beads recommended for clarity in business decisions, courage, and grounded action.',
        whatsappText:
          'Namaskar Anjan Ji, I want to inquire about Pyrite and Tiger Eye Bracelet.',
      },
      {
        kicker: 'Holistic Balance',
        title: 'Seven Chakra Strand',
        description:
          'Seven natural stones paired with Rudraksha for everyday emotional equilibrium and vitality.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Seven Chakra Bracelet.',
      },
    ],
    otherLinks: [
      { href: '/siddha-kabach', label: 'Siddha Kabach' },
      { href: '/certified-gems', label: 'Certified Gems' },
    ],
  },
  'certified-gems': {
    slug: 'certified-gems',
    title: 'Certified Gems',
    badges: ['Planetary Ratna', 'Lab Certified'],
    summary:
      'Natural, untreated, and lab-certified Navaratna gemstones matched to your ascendant and planetary dignity—recommended only when your birth chart genuinely calls for one.',
    orderWhatsappText: 'Namaskar Anjan Ji, I would like to inquire about Certified Gems.',
    imageUrl: IMAGES.gems,
    imageAlt: 'Lab-certified Vedic astrological gemstones',
    fallbackImage: FALLBACK_IMAGES.gems,
    sectionKicker: 'Authentic Navaratna',
    sectionHeading: 'Primary Planetary Gemstones',
    items: [
      {
        kicker: 'Guru • Jupiter',
        title: 'Yellow Sapphire (Pukhraj)',
        description:
          'Ceylon-origin Pukhraj for wisdom, marital harmony, and academic or financial growth.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Yellow Sapphire (Pukhraj).',
      },
      {
        kicker: 'Shani • Saturn',
        title: 'Blue Sapphire (Neelam)',
        description:
          'Carefully tested natural Neelam prescribed only after thorough chart and trial verification.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Blue Sapphire (Neelam).',
      },
      {
        kicker: 'Mangal & Budh',
        title: 'Red Coral & Emerald',
        description:
          'Italian Red Coral (Moonga) and Zambian Emerald (Panna) with full gemological certification.',
        whatsappText: 'Namaskar Anjan Ji, I want to inquire about Moonga or Panna.',
      },
    ],
    otherLinks: [
      { href: '/siddha-kabach', label: 'Siddha Kabach' },
      { href: '/spiritual-bracelets', label: 'Spiritual Bracelets' },
    ],
  },
};
