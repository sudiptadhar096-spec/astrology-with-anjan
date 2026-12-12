import Link from 'next/link';
import {
  MessageCircle,
  PlayCircle,
  Award,
  GraduationCap,
  Landmark,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Map as MapIcon,
  Clock,
  BadgeCheck,
  Phone,
} from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { SacredImage } from '@/components/SacredImage';
import { RevealSection } from '@/components/RevealSection';
import { HomeBookingForm } from '@/components/HomeBookingForm';
import { ContactBookingForm } from '@/components/ContactBookingForm';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  type DeviceEdition,
  FALLBACK_IMAGES,
  IMAGES,
  type RemedyPageContent,
  YOUTUBE_CHANNEL_URL,
  buildEditionHref,
  buildWhatsAppUrl,
} from '@/lib/site-data';

interface ViewProps {
  basePath?: string;
  switcherEdition?: DeviceEdition | 'auto';
}

export function TabletHomeView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="tablet"
        activeSection="home"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        {/* Tablet 2-Column Balanced Hero */}
        <section className="max-w-4xl mx-auto px-5 py-10">
          <div className="grid grid-cols-12 gap-6 items-stretch">
            <div className="col-span-7 flex flex-col justify-center gap-4">
              <div className="flex flex-wrap items-center gap-1.5 hero-reveal">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
                  Jyotish Ratna
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
                  Jyotirvid
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
                  B.Sc (Calcutta Univ.)
                </span>
              </div>

              <h1 className="hero-reveal hero-delay-1 font-display text-[36px] leading-[42px] tracking-[-0.35px] font-semibold text-on-surface text-balance">
                Clarity Through Classical Vedic Astrology
              </h1>

              <p className="hero-reveal hero-delay-2 text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                Authentic Janma Kundali analysis, practical planetary remedies, and spiritual
                guidance rooted in Gayetri Ashram Shantikunj Haridwar—serving Chinsurah, Hind
                Motor, and online seekers.
              </p>

              <div className="hero-reveal hero-delay-3 flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] font-medium">
                    Inquire on WhatsApp
                  </span>
                </a>

                <a
                  href="#remedies"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span className="text-[14px] leading-[20px] font-medium">Browse Remedies</span>
                </a>
              </div>
            </div>

            <div className="col-span-5 flex flex-col hero-reveal hero-delay-2">
              <div className="h-full bg-surface-container-lowest border border-outline-variant rounded-[12px] p-3 flex flex-col justify-between gap-3">
                <div className="overflow-hidden rounded-[8px] flex-1">
                  <SacredImage
                    src={IMAGES.portrait}
                    fallbackImage={FALLBACK_IMAGES.portrait}
                    alt="Astrologer Anjan — Jyotish Ratna and Jyotirvid"
                    priority
                    sizes="42vw"
                    containerClassName="relative w-full h-72"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                      Anjan
                    </p>
                    <p className="text-[12px] leading-[18px] text-secondary">
                      Shantikunj Haridwar
                    </p>
                  </div>
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:text-primary text-[12px] font-medium shrink-0"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tablet Lineage Section (2+1 grid) */}
        <RevealSection
          id="lineage"
          className="bg-surface-container-low border-y border-outline-variant py-12"
        >
          <div className="max-w-4xl mx-auto px-5 flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  Credentials &amp; Lineage
                </span>
                <h2 className="font-headline text-[30px] leading-[38px] font-semibold text-on-surface">
                  Analytical Rigor Meets Sacred Tradition
                </h2>
              </div>
              <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-sm">
                Combining astronomical calculation with time-tested Vedic wisdom.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 items-stretch">
              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex flex-col gap-2">
                <header className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                    Jyotish Ratna &amp; Jyotirvid
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Recognized classical titles in Vedic horoscopy, Vimshottari Dasha interpretation,
                  and remedial Jyotish.
                </p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex flex-col gap-2">
                <header className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                    B.Sc, Calcutta University
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Grounded scientific education informing objective, structured planetary and
                  mathematical chart analysis.
                </p>
              </article>

              <article className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex items-start gap-4">
                <Landmark className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[18px] leading-[26px] font-semibold text-on-surface">
                    Gayetri Ashram Shantikunj Haridwar
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Spiritually attached to Gayetri Ashram Shantikunj Haridwar, ensuring every
                    remedy, mantra, and energized Kabach adheres to disciplined Vedic standards.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </RevealSection>

        {/* Tablet Sacred Remedies (2-up + Featured Wide Card) */}
        <RevealSection id="remedies" className="max-w-4xl mx-auto px-5 py-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                Sacred Offerings
              </span>
              <h2 className="font-headline text-[30px] leading-[38px] font-semibold text-on-surface">
                Authentic Vedic Remedies
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-xs">
              Recommended strictly after reviewing your birth chart.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 items-stretch">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.kabach}
                    fallbackLabel="Siddha Navagraha Kabach"
                    fallbackSubtitle="Consecrated Vedic Talisman · Shantikunj Haridwar"
                    alt="Consecrated Vedic Kabach talisman"
                    sizes="48vw"
                    containerClassName="relative w-full h-44"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] font-medium text-secondary">
                    Protective Talisman
                  </span>
                  <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                    Siddha Kabach
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Custom-prepared Navagraha and protective Kabach consecrated with Vedic mantras for
                  planetary harmony.
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant">
                <Link
                  href={buildEditionHref(basePath, '/siddha-kabach')}
                  className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-primary hover:text-primary-container"
                >
                  <span>Explore Siddha Kabach</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.bracelet}
                    fallbackImage={FALLBACK_IMAGES.bracelet}
                    alt="Authentic Rudraksha and natural crystal spiritual bracelet"
                    sizes="48vw"
                    containerClassName="relative w-full h-44"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] font-medium text-secondary">
                    Daily Energy
                  </span>
                  <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                    Spiritual Bracelets
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Hand-selected Rudraksha, Pyrite, Tiger Eye, and Seven Chakra bracelets energized
                  for clarity and balance.
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant">
                <Link
                  href={buildEditionHref(basePath, '/spiritual-bracelets')}
                  className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-primary hover:text-primary-container"
                >
                  <span>Explore Bracelets</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            {/* Full-span horizontal featured card on Tablet */}
            <article className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 grid grid-cols-12 gap-5 items-center">
              <div className="col-span-5 overflow-hidden rounded-[8px]">
                <SacredImage
                  src={IMAGES.gems}
                  fallbackImage={FALLBACK_IMAGES.gems}
                  alt="Certified Vedic astrological gemstones"
                  sizes="40vw"
                  containerClassName="relative w-full h-48"
                  className="object-cover"
                />
              </div>
              <div className="col-span-7 flex flex-col gap-3">
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Planetary Ratna
                </span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Certified Gems
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Lab-certified Pukhraj, Neelam, Moonga, and Panna matched to your ascendant and
                  planetary strength—never prescribed unnecessarily.
                </p>
                <div className="pt-2 border-t border-outline-variant">
                  <Link
                    href={buildEditionHref(basePath, '/certified-gems')}
                    className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-primary hover:text-primary-container"
                  >
                    <span>Explore Certified Gems</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </RevealSection>

        {/* Tablet YouTube Section */}
        <RevealSection
          id="youtube"
          className="bg-surface-container-low border-y border-outline-variant py-12"
        >
          <div className="max-w-4xl mx-auto px-5">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  Video Teachings
                </span>
                <h2 className="font-headline text-[30px] leading-[38px] font-semibold text-on-surface">
                  Astrology with Anjan on YouTube
                </h2>
              </div>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container text-[13px] font-medium whitespace-nowrap shrink-0"
              >
                <PlayCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>YouTube Channel</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-5 items-stretch">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-3"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.ytKundali}
                    fallbackImage={FALLBACK_IMAGES.ytKundali}
                    alt="Kundali Reading and Planetary Transit Analysis"
                    sizes="48vw"
                    containerClassName="relative w-full h-44"
                    className="object-cover"
                  />
                </div>
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Horoscope &amp; Transits
                </span>
                <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  Understanding Saturn &amp; Jupiter Transits in Your Chart
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Practical explanations of planetary periods, Dasha shifts, and accessible
                  remedies.
                </p>
              </a>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-3"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.ytHaridwar}
                    fallbackImage={FALLBACK_IMAGES.ytHaridwar}
                    alt="Gayetri Ashram Shantikunj Haridwar Spiritual Guidance"
                    sizes="48vw"
                    containerClassName="relative w-full h-44"
                    className="object-cover"
                  />
                </div>
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Spiritual Remedies
                </span>
                <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                  How Authentic Kabach &amp; Gemstones Are Selected
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Learn why birth-chart verification matters before wearing any Ratna or Kabach.
                </p>
              </a>
            </div>
          </div>
        </RevealSection>

        {/* Tablet Chambers & Booking (2-col Chambers above Full-Width Form) */}
        <RevealSection id="chambers" className="max-w-4xl mx-auto px-5 py-12">
          <div id="book-consultation" className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  In-Person &amp; Online
                </span>
                <h2 className="font-headline text-[30px] leading-[38px] font-semibold text-on-surface">
                  Chambers &amp; Direct Booking
                </h2>
              </div>
              <Link
                href={buildEditionHref(basePath, '/contact')}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary hover:text-primary-container"
              >
                <span>View full hours &amp; directions</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                    Chinsurah Chamber
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Chinsurah, Hooghly — Tue, Thu &amp; Sat by appointment.
                  </p>
                </div>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-on-surface">
                    Hind Motor Chamber
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Hind Motor, Hooghly — Wed, Fri &amp; Sun consultations.
                  </p>
                </div>
              </article>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                  Request a Consultation
                </h3>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="font-mono text-[14px] font-medium text-primary tabular-nums inline-flex items-center gap-1.5"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>

              <HomeBookingForm />
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="tablet"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="home"
      />
    </>
  );
}

export function TabletContactView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="tablet"
        activeSection="chambers"
        basePath={basePath}
        bookAnchor="/contact#contact-form"
      />

      <main id="top" className="flex-1">
        <section className="max-w-4xl mx-auto px-5 pt-10 pb-6">
          <div className="flex flex-col gap-3 hero-reveal">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium">
                Chinsurah
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium">
                Hind Motor
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium">
                Phone &amp; WhatsApp
              </span>
            </div>

            <h1 className="font-display text-[36px] leading-[42px] tracking-[-0.35px] font-semibold text-on-surface text-balance">
              Chambers, Hours &amp; Direct Contact
            </h1>

            <p className="text-[15px] leading-[24px] text-on-surface-variant max-w-2xl">
              Visit Anjan (Jyotish Ratna, Jyotirvid) in person at Chinsurah or Hind Motor, or
              connect via WhatsApp and phone for remote Kundali readings.
            </p>
          </div>
        </section>

        <RevealSection className="max-w-4xl mx-auto px-5 pb-12">
          <div className="grid grid-cols-2 gap-5 items-stretch">
            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[12px] font-medium text-secondary uppercase">
                      Hooghly Chamber I
                    </span>
                    <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                      Chinsurah Chamber
                    </h2>
                  </div>
                  <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                </header>

                <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                  <div className="flex items-start gap-2">
                    <MapIcon className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Chinsurah, Hooghly (near Chinsurah Railway Station).
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Tue, Thu &amp; Sat •{' '}
                      <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                        10:00 AM – 1:30 PM &amp; 5:00 PM – 8:00 PM
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Janma Kundali reading, Kabach &amp; certified gemstone selection.
                    </p>
                  </div>
                </div>
              </div>

              <footer className="pt-3 border-t border-outline-variant flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Namaskar Anjan Ji, I would like to book an appointment at Chinsurah Chamber.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container text-[13px] font-medium"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Chinsurah</span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-surface-container-lowest border border-outline-variant text-on-surface text-[13px] font-medium"
                >
                  <span>Call</span>
                </a>
              </footer>
            </article>

            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[12px] font-medium text-secondary uppercase">
                      Hooghly Chamber II
                    </span>
                    <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                      Hind Motor Chamber
                    </h2>
                  </div>
                  <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                </header>

                <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                  <div className="flex items-start gap-2">
                    <MapIcon className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Hind Motor, Hooghly (near Hind Motor Station &amp; GT Road).
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Wed, Fri &amp; Sun •{' '}
                      <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                        10:30 AM – 2:00 PM &amp; 5:30 PM – 8:30 PM
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Horoscope consultation, spiritual bracelet sizing &amp; remedies.
                    </p>
                  </div>
                </div>
              </div>

              <footer className="pt-3 border-t border-outline-variant flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Namaskar Anjan Ji, I would like to book an appointment at Hind Motor Chamber.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container text-[13px] font-medium"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Hind Motor</span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-surface-container-lowest border border-outline-variant text-on-surface text-[13px] font-medium"
                >
                  <span>Call</span>
                </a>
              </footer>
            </article>
          </div>
        </RevealSection>

        <RevealSection
          id="contact-form"
          className="bg-surface-container-low border-y border-outline-variant py-12"
        >
          <div className="max-w-4xl mx-auto px-5 flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <h3 className="font-headline text-[15px] font-semibold text-on-surface">
                  Phone &amp; WhatsApp
                </h3>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="font-mono text-[13px] font-medium text-primary tabular-nums"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <p className="text-[12px] text-on-surface-variant">Daily 9:30 AM – 8:30 PM</p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
                <PlayCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                <h3 className="font-headline text-[15px] font-semibold text-on-surface">
                  YouTube Channel
                </h3>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] font-medium text-primary"
                >
                  Astrology with Anjan
                </a>
                <p className="text-[12px] text-on-surface-variant">Transit &amp; remedy videos</p>
              </article>

              <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
                <Landmark className="w-4 h-4 text-secondary" aria-hidden="true" />
                <h3 className="font-headline text-[15px] font-semibold text-on-surface">
                  Lineage
                </h3>
                <p className="text-[12px] leading-[18px] text-on-surface-variant">
                  Gayetri Ashram Shantikunj Haridwar • B.Sc (CU)
                </p>
              </article>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
                  Send Consultation or Remedy Request
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Prepare a pre-filled WhatsApp inquiry for your preferred chamber or remedy.
                </p>
              </div>
              <ContactBookingForm />
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="tablet"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="contact"
      />
    </>
  );
}

interface TabletRemedyViewProps extends ViewProps {
  content: RemedyPageContent;
}

export function TabletRemedyView({
  content,
  basePath = '',
  switcherEdition = 'auto',
}: TabletRemedyViewProps) {
  const [first, second, third] = content.items;

  return (
    <>
      <SiteHeader
        edition="tablet"
        activeSection="remedies"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        <section className="max-w-4xl mx-auto px-5 py-10">
          <div className="mb-5 hero-reveal">
            <Link
              href={buildEditionHref(basePath, '/#remedies')}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-secondary hover:text-primary"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Sacred Offerings</span>
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-6 items-center">
            <div className="col-span-5 hero-reveal hero-delay-1">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-3">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={content.imageUrl}
                    fallbackImage={content.fallbackImage}
                    fallbackLabel={content.fallbackLabel}
                    fallbackSubtitle={content.fallbackSubtitle}
                    alt={content.imageAlt}
                    priority
                    sizes="42vw"
                    containerClassName="relative w-full h-72"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-7 flex flex-col gap-4 hero-reveal hero-delay-2">
              <div className="flex flex-wrap items-center gap-2">
                {content.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-[36px] leading-[42px] tracking-[-0.35px] font-semibold text-on-surface text-balance">
                {content.title}
              </h1>

              <p className="text-[15px] leading-[24px] text-on-surface-variant text-pretty">
                {content.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(content.orderWhatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container text-[14px] font-medium"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Order via WhatsApp</span>
                </a>

                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low text-[14px] font-medium"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Call {CONTACT_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <RevealSection className="bg-surface-container-low border-y border-outline-variant py-12">
          <div className="max-w-4xl mx-auto px-5">
            <div className="flex flex-col gap-1 mb-6">
              <span className="text-[12px] font-medium text-secondary uppercase">
                {content.sectionKicker}
              </span>
              <h2 className="font-headline text-[30px] leading-[38px] font-semibold text-on-surface">
                {content.sectionHeading}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-5 items-stretch">
              {[first, second].map((item) => (
                <article
                  key={item.title}
                  className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[12px] font-medium text-secondary">{item.kicker}</span>
                    <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-outline-variant">
                    <a
                      href={buildWhatsAppUrl(item.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-primary hover:text-primary-container"
                    >
                      <span>Inquire on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              ))}

              <article className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-[8px] p-5 flex items-center justify-between gap-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[12px] font-medium text-secondary">{third.kicker}</span>
                  <h3 className="font-headline text-[20px] leading-[26px] font-semibold text-on-surface">
                    {third.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {third.description}
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(third.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] border border-outline-variant text-[14px] font-medium text-primary hover:bg-surface-container-low whitespace-nowrap shrink-0"
                >
                  <span>Inquire on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="max-w-4xl mx-auto px-5 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-[24px] leading-[32px] font-semibold text-on-surface">
              Explore Other Remedies
            </h2>
            <div className="flex items-center gap-3">
              {content.otherLinks.map((link) => (
                <Link
                  key={link.href}
                  href={buildEditionHref(basePath, link.href)}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low text-[14px] font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="tablet"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug={content.slug}
      />
    </>
  );
}
