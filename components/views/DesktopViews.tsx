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

export function DesktopHomeView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="desktop"
        activeSection="home"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        {/* Asymmetric Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-center gap-2 hero-reveal">
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                  Jyotish Ratna
                </span>
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                  Jyotirvid
                </span>
                <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                  B.Sc (Calcutta University)
                </span>
              </div>

              <h1 className="hero-reveal hero-delay-1 font-display text-[48px] leading-[56px] tracking-[-0.5px] font-semibold text-on-surface text-balance">
                Clarity Through Classical Vedic Astrology
              </h1>

              <p className="hero-reveal hero-delay-2 text-[16px] leading-[26px] text-on-surface-variant max-w-prose text-pretty">
                Authentic Janma Kundali analysis, practical planetary remedies, and spiritual
                guidance rooted in Gayetri Ashram Shantikunj Haridwar—serving seekers in Chinsurah,
                Hind Motor, and worldwide.
              </p>

              <div className="hero-reveal hero-delay-3 flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Inquire on WhatsApp
                  </span>
                </a>

                <a
                  href="#remedies"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Browse Remedies
                  </span>
                </a>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-4 hero-reveal hero-delay-2">
              <div className="group bg-surface-container-lowest border border-outline-variant rounded-[12px] p-4 flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.portrait}
                    fallbackImage={FALLBACK_IMAGES.portrait}
                    alt="Astrologer Anjan — Jyotish Ratna and Jyotirvid"
                    priority
                    sizes="40vw"
                    containerClassName="relative w-full h-80"
                    className="object-cover object-top transition-transform duration-250 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div>
                    <p className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                      Anjan
                    </p>
                    <p className="text-[14px] leading-[22px] text-secondary">
                      Gayetri Ashram Shantikunj Haridwar
                    </p>
                  </div>

                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface hover:text-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
                  >
                    <PlayCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                      YouTube
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lineage & Academic Background Band */}
        <RevealSection
          id="lineage"
          className="bg-surface-container-low border-y border-outline-variant py-16"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-5 flex flex-col gap-2">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  Credentials &amp; Lineage
                </span>
                <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface text-balance">
                  Analytical Rigor Meets Sacred Tradition
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant text-pretty">
                  Every consultation combines precise astronomical calculation with time-tested
                  Vedic wisdom.
                </p>
              </div>

              <div className="col-span-7 grid grid-cols-2 gap-4 items-stretch">
                <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col gap-2">
                  <header className="flex flex-col gap-1.5">
                    <Award className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                      Jyotish Ratna &amp; Jyotirvid
                    </h3>
                  </header>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Recognized classical titles in Vedic horoscopy, Vimshottari Dasha
                    interpretation, and remedial Jyotish.
                  </p>
                </article>

                <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col gap-2">
                  <header className="flex flex-col gap-1.5">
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

                <article className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                  <Landmark className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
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
          </div>
        </RevealSection>

        {/* Sacred Remedies & Products Catalog */}
        <RevealSection id="remedies" className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                Sacred Offerings
              </span>
              <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface">
                Authentic Vedic Remedies
              </h2>
            </div>
            <p className="text-[14px] leading-[22px] text-on-surface-variant max-w-md text-pretty">
              Prepared and recommended strictly after reviewing your birth chart. Order directly via
              WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 items-stretch">
            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-150 ease-out">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.kabach}
                    fallbackLabel="Siddha Navagraha Kabach"
                    fallbackSubtitle="Consecrated Vedic Talisman · Shantikunj Haridwar Tradition"
                    alt="Consecrated Vedic Kabach talisman"
                    sizes="33vw"
                    containerClassName="relative w-full h-52"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                    Protective Talisman
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                    Siddha Kabach
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Custom-prepared Navagraha and protective Kabach consecrated with Vedic mantras for
                  planetary harmony and peace of mind.
                </p>
              </div>
              <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <Link
                  href={buildEditionHref(basePath, '/siddha-kabach')}
                  className="inline-flex items-center gap-2 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container transition-colors"
                >
                  <span>Explore Siddha Kabach</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-150 ease-out">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.bracelet}
                    fallbackImage={FALLBACK_IMAGES.bracelet}
                    alt="Authentic Rudraksha and natural crystal spiritual bracelet"
                    sizes="33vw"
                    containerClassName="relative w-full h-52"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                    Daily Energy
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                    Spiritual Bracelets
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Hand-selected Rudraksha, Pyrite, Tiger Eye, and Seven Chakra bracelets energized
                  for focus, confidence, and balanced energy.
                </p>
              </div>
              <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <Link
                  href={buildEditionHref(basePath, '/spiritual-bracelets')}
                  className="inline-flex items-center gap-2 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container transition-colors"
                >
                  <span>Explore Bracelets</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform duration-150 ease-out">
              <div className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.gems}
                    fallbackImage={FALLBACK_IMAGES.gems}
                    alt="Certified Vedic astrological gemstones"
                    sizes="33vw"
                    containerClassName="relative w-full h-52"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                    Planetary Ratna
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                    Certified Gems
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Lab-certified Pukhraj, Neelam, Moonga, and Panna matched to your ascendant and
                  planetary strength—never prescribed unnecessarily.
                </p>
              </div>
              <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
                <Link
                  href={buildEditionHref(basePath, '/certified-gems')}
                  className="inline-flex items-center gap-2 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container transition-colors"
                >
                  <span>Explore Certified Gems</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>
          </div>
        </RevealSection>

        {/* YouTube Channel Section */}
        <RevealSection
          id="youtube"
          className="bg-surface-container-low border-y border-outline-variant py-16"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-end justify-between gap-6 mb-8">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  Video Teachings
                </span>
                <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface">
                  Watch Astrology with Anjan on YouTube
                </h2>
              </div>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <PlayCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                  YouTube Channel
                </span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6 items-stretch">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col gap-4 hover:-translate-y-0.5 transition-transform duration-150 ease-out"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.ytKundali}
                    fallbackImage={FALLBACK_IMAGES.ytKundali}
                    alt="Kundali Reading and Planetary Transit Analysis"
                    sizes="50vw"
                    containerClassName="relative w-full h-56"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                    Horoscope &amp; Transits
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                    Understanding Saturn &amp; Jupiter Transits in Your Chart
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Practical explanations of planetary periods, Dasha shifts, and accessible
                  household remedies.
                </p>
              </a>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col gap-4 hover:-translate-y-0.5 transition-transform duration-150 ease-out"
              >
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={IMAGES.ytHaridwar}
                    fallbackImage={FALLBACK_IMAGES.ytHaridwar}
                    alt="Gayetri Ashram Shantikunj Haridwar Spiritual Guidance"
                    sizes="50vw"
                    containerClassName="relative w-full h-56"
                    className="object-cover"
                  />
                </div>
                <header className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                    Spiritual Remedies
                  </span>
                  <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                    How Authentic Kabach &amp; Gemstones Are Selected
                  </h3>
                </header>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Learn why birth-chart verification matters before wearing any Ratna, bracelet, or
                  protective Kabach.
                </p>
              </a>
            </div>
          </div>
        </RevealSection>

        {/* Chambers & Consultation Booking */}
        <RevealSection id="chambers" className="max-w-6xl mx-auto px-6 py-16">
          <div id="book-consultation" className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                  In-Person &amp; Online
                </span>
                <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface">
                  Chambers &amp; Direct Booking
                </h2>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Meet Anjan in person at either Hooghly chamber or schedule a phone and WhatsApp
                  consultation.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                      Chinsurah Chamber
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Chinsurah, Hooghly, West Bengal — By prior appointment via phone or WhatsApp.
                    </p>
                  </div>
                </article>

                <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                      Hind Motor Chamber
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Hind Motor, Hooghly, West Bengal — In-person Kundali &amp; gemstone
                      consultations.
                    </p>
                  </div>
                </article>
              </div>

              <Link
                href={buildEditionHref(basePath, '/contact')}
                className="inline-flex items-center gap-2 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container transition-colors"
              >
                <span>View full chamber timings &amp; directions</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="col-span-6 bg-surface-container-lowest border border-outline-variant rounded-[12px] p-8 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-[28px] leading-[36px] font-semibold text-on-surface">
                  Request a Consultation
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Call or message directly on{' '}
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="font-mono text-[14px] leading-[20px] font-medium text-on-surface hover:text-primary tabular-nums"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  , or prepare your request below.
                </p>
              </div>

              <HomeBookingForm />
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="desktop"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="home"
      />
    </>
  );
}

export function DesktopContactView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="desktop"
        activeSection="chambers"
        basePath={basePath}
        bookAnchor="/contact#contact-form"
      />

      <main id="top" className="flex-1">
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-8">
          <div className="flex flex-col gap-4 max-w-3xl hero-reveal">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                Chinsurah
              </span>
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                Hind Motor
              </span>
              <span className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium">
                Phone &amp; WhatsApp
              </span>
            </div>

            <h1 className="font-display text-[48px] leading-[56px] tracking-[-0.5px] font-semibold text-on-surface text-balance">
              Chambers, Hours &amp; Direct Contact
            </h1>

            <p className="text-[16px] leading-[26px] text-on-surface-variant text-pretty">
              Visit Anjan (Jyotish Ratna, Jyotirvid) in person at Chinsurah or Hind Motor, or
              connect via WhatsApp and phone for remote Kundali readings and Vedic remedies.
            </p>
          </div>
        </section>

        <RevealSection className="max-w-6xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-2 gap-6 items-stretch">
            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                      Hooghly Chamber I
                    </span>
                    <h2 className="font-headline text-[28px] leading-[36px] font-semibold text-on-surface">
                      Chinsurah Chamber
                    </h2>
                  </div>
                  <MapPin className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                </header>

                <div className="flex flex-col gap-2.5 pt-2.5 border-t border-outline-variant">
                  <div className="flex items-start gap-2.5">
                    <MapIcon className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Chinsurah, District Hooghly, West Bengal (accessible from Chinsurah Railway
                      Station).
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Tuesday, Thursday &amp; Saturday •{' '}
                      <span className="font-mono text-[14px] leading-[20px] font-medium text-on-surface tabular-nums">
                        10:00 AM – 1:30 PM
                      </span>{' '}
                      &amp;{' '}
                      <span className="font-mono text-[14px] leading-[20px] font-medium text-on-surface tabular-nums">
                        5:00 PM – 8:00 PM
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      In-person Janma Kundali reading, Kabach consecration, and certified gemstone
                      selection.
                    </p>
                  </div>
                </div>
              </div>

              <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(
                    'Namaskar Anjan Ji, I would like to book an appointment at Chinsurah Chamber.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Book Chinsurah Visit
                  </span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap"
                >
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Call Chamber
                  </span>
                </a>
              </footer>
            </article>

            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                      Hooghly Chamber II
                    </span>
                    <h2 className="font-headline text-[28px] leading-[36px] font-semibold text-on-surface">
                      Hind Motor Chamber
                    </h2>
                  </div>
                  <MapPin className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
                </header>

                <div className="flex flex-col gap-2.5 pt-2.5 border-t border-outline-variant">
                  <div className="flex items-start gap-2.5">
                    <MapIcon className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Hind Motor, District Hooghly, West Bengal (near Hind Motor Railway Station
                      &amp; GT Road).
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Wednesday, Friday &amp; Sunday •{' '}
                      <span className="font-mono text-[14px] leading-[20px] font-medium text-on-surface tabular-nums">
                        10:30 AM – 2:00 PM
                      </span>{' '}
                      &amp;{' '}
                      <span className="font-mono text-[14px] leading-[20px] font-medium text-on-surface tabular-nums">
                        5:30 PM – 8:30 PM
                      </span>
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BadgeCheck className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      Detailed horoscope consultation, spiritual bracelet sizing, and planetary
                      remedy guidance.
                    </p>
                  </div>
                </div>
              </div>

              <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppUrl(
                    'Namaskar Anjan Ji, I would like to book an appointment at Hind Motor Chamber.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Book Hind Motor Visit
                  </span>
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap"
                >
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Call Chamber
                  </span>
                </a>
              </footer>
            </article>
          </div>
        </RevealSection>

        <RevealSection
          id="contact-form"
          className="bg-surface-container-low border-y border-outline-variant py-16"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-5 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                    Direct Channels
                  </span>
                  <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface">
                    Connect Directly with Anjan
                  </h2>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Prior appointment is recommended for both Chinsurah and Hind Motor chambers.
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                    <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                        Phone &amp; WhatsApp
                      </h3>
                      <a
                        href={CONTACT_PHONE_HREF}
                        className="font-mono text-[14px] leading-[20px] font-medium text-primary hover:text-primary-container tabular-nums"
                      >
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                      <p className="text-[14px] leading-[22px] text-on-surface-variant">
                        Daily{' '}
                        <span className="font-mono text-[14px] leading-[20px] font-medium tabular-nums">
                          9:30 AM – 8:30 PM
                        </span>{' '}
                        for appointments and remedy inquiries.
                      </p>
                    </div>
                  </article>

                  <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                    <PlayCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                        YouTube Channel
                      </h3>
                      <a
                        href={YOUTUBE_CHANNEL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container"
                      >
                        Astrology with Anjan
                      </a>
                      <p className="text-[14px] leading-[22px] text-on-surface-variant">
                        Watch planetary transit videos and spiritual guidance.
                      </p>
                    </div>
                  </article>

                  <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex items-start gap-4">
                    <Landmark className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                        Spiritual Attachment
                      </h3>
                      <p className="text-[14px] leading-[22px] text-on-surface-variant">
                        Gayetri Ashram Shantikunj Haridwar • B.Sc (Calcutta University)
                      </p>
                    </div>
                  </article>
                </div>
              </div>

              <div className="col-span-7 bg-surface-container-lowest border border-outline-variant rounded-[12px] p-8 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[28px] leading-[36px] font-semibold text-on-surface">
                    Send Consultation or Remedy Request
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    Share your preferred chamber or product interest (Kabach, Bracelet, Gems) to
                    open a pre-filled WhatsApp message.
                  </p>
                </div>

                <ContactBookingForm />
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="desktop"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="contact"
      />
    </>
  );
}

interface DesktopRemedyViewProps extends ViewProps {
  content: RemedyPageContent;
}

export function DesktopRemedyView({
  content,
  basePath = '',
  switcherEdition = 'auto',
}: DesktopRemedyViewProps) {
  return (
    <>
      <SiteHeader
        edition="desktop"
        activeSection="remedies"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="mb-6 hero-reveal">
            <Link
              href={buildEditionHref(basePath, '/#remedies')}
              className="inline-flex items-center gap-1.5 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-secondary hover:text-primary transition-colors duration-150 ease-out"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Sacred Offerings</span>
            </Link>
          </div>

          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-6 hero-reveal hero-delay-1">
              <div className="group bg-surface-container-lowest border border-outline-variant rounded-[12px] p-4">
                <div className="overflow-hidden rounded-[8px]">
                  <SacredImage
                    src={content.imageUrl}
                    fallbackImage={content.fallbackImage}
                    fallbackLabel={content.fallbackLabel}
                    fallbackSubtitle={content.fallbackSubtitle}
                    alt={content.imageAlt}
                    priority
                    sizes="50vw"
                    containerClassName="relative w-full h-96"
                    className="object-cover transition-transform duration-250 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-6 flex flex-col gap-6 hero-reveal hero-delay-2">
              <div className="flex flex-wrap items-center gap-2">
                {content.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center px-4 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] tracking-[0.3px] font-medium"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-[48px] leading-[56px] tracking-[-0.5px] font-semibold text-on-surface text-balance">
                {content.title}
              </h1>

              <p className="text-[16px] leading-[26px] text-on-surface-variant text-pretty">
                {content.summary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={buildWhatsAppUrl(content.orderWhatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Order via WhatsApp
                  </span>
                </a>

                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
                    Call {CONTACT_PHONE_DISPLAY}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <RevealSection className="bg-surface-container-low border-y border-outline-variant py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col gap-1 mb-8">
              <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
                {content.sectionKicker}
              </span>
              <h2 className="font-headline text-[36px] leading-[44px] tracking-[-0.25px] font-semibold text-on-surface">
                {content.sectionHeading}
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-6 items-stretch">
              {content.items.map((item) => (
                <article
                  key={item.title}
                  className="h-full bg-surface-container-lowest border border-outline-variant rounded-[8px] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary">
                      {item.kicker}
                    </span>
                    <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[22px] text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-outline-variant">
                    <a
                      href={buildWhatsAppUrl(item.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[14px] leading-[20px] tracking-[0.2px] font-medium text-primary hover:text-primary-container transition-colors"
                    >
                      <span>Inquire on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        <RevealSection className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-headline text-[28px] leading-[36px] font-semibold text-on-surface">
              Explore Other Remedies
            </h2>
            <div className="flex items-center gap-4">
              {content.otherLinks.map((link) => (
                <Link
                  key={link.href}
                  href={buildEditionHref(basePath, link.href)}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] text-[14px] leading-[20px] tracking-[0.2px] font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="desktop"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug={content.slug}
      />
    </>
  );
}
