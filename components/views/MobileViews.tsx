import Link from 'next/link';
import {
  MessageCircle,
  PlayCircle,
  ArrowRight,
  ArrowLeft,
  MapPin,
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

export function MobileHomeView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="mobile"
        activeSection="home"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        {/* Mobile Hero (Portrait First — matches Stitch Astrology_with_Anjan___Mobile.html) */}
        <section className="px-4 py-8 flex flex-col gap-6">
          <div className="hero-reveal bg-surface-container-lowest border border-outline-variant rounded-[12px] p-2 flex flex-col gap-2">
            <div className="overflow-hidden rounded-[8px]">
              <SacredImage
                src={IMAGES.portrait}
                fallbackImage={FALLBACK_IMAGES.portrait}
                alt="Astrologer Anjan — Jyotish Ratna and Jyotirvid"
                priority
                sizes="100vw"
                containerClassName="relative w-full h-72"
                className="object-cover object-top"
              />
            </div>

            <div className="px-1 pb-1 flex items-center justify-between gap-2">
              <div>
                <p className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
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
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-on-surface shrink-0"
              >
                <PlayCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="text-[12px] leading-[16px] font-medium">YouTube</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
              Jyotish Ratna
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
              Jyotirvid
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] leading-[16px] font-medium">
              B.Sc (Calcutta Univ.)
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.25px] font-semibold text-on-surface text-balance">
            Clarity Through Classical Vedic Astrology
          </h1>

          <p className="text-[14px] leading-[22px] text-on-surface-variant text-pretty">
            Authentic Kundali analysis and spiritual remedies rooted in Gayetri Ashram Shantikunj
            Haridwar—serving Chinsurah, Hind Motor, and online seekers.
          </p>

          <div className="flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[14px] leading-[20px] font-medium">
                WhatsApp {CONTACT_PHONE_DISPLAY}
              </span>
            </a>

            <a
              href="#remedies"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <span className="text-[14px] leading-[20px] font-medium">
                Browse Kabach, Bracelets &amp; Gems
              </span>
            </a>
          </div>
        </section>

        {/* Mobile Lineage Section */}
        <RevealSection
          id="lineage"
          className="bg-surface-container-low border-y border-outline-variant px-4 py-8 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
              Credentials
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Scholarly &amp; Spiritual Lineage
            </h2>
          </div>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
              Jyotish Ratna &amp; Jyotirvid
            </h3>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Classical mastery in Vedic horoscopy, planetary transits, and remedial guidance.
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
              B.Sc (Calcutta University)
            </h3>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Analytical rigor paired with traditional astronomical calculation.
            </p>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-1">
            <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
              Gayetri Ashram Shantikunj Haridwar
            </h3>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Spiritually attached to Haridwar ashram traditions for authentic consecration.
            </p>
          </article>
        </RevealSection>

        {/* Mobile Sacred Remedies Section */}
        <RevealSection id="remedies" className="px-4 py-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
              Sacred Offerings
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Authentic Vedic Remedies
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded-[8px]">
                <SacredImage
                  src={IMAGES.kabach}
                  fallbackLabel="Siddha Navagraha Kabach"
                  fallbackSubtitle="Consecrated Vedic Talisman"
                  alt="Consecrated Vedic Kabach"
                  sizes="100vw"
                  containerClassName="relative w-full h-44"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Protective Talisman
                </span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Siddha Kabach
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Custom-prepared Navagraha Kabach consecrated with Vedic mantras.
                </p>
              </div>
              <footer className="pt-2 border-t border-outline-variant">
                <Link
                  href={buildEditionHref(basePath, '/siddha-kabach')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
                >
                  <span>Explore Siddha Kabach</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded-[8px]">
                <SacredImage
                  src={IMAGES.bracelet}
                  fallbackImage={FALLBACK_IMAGES.bracelet}
                  alt="Spiritual Rudraksha and Crystal Bracelet"
                  sizes="100vw"
                  containerClassName="relative w-full h-44"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Daily Energy
                </span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Spiritual Bracelets
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Rudraksha, Pyrite, and natural crystal bracelets energized for clarity and balance.
                </p>
              </div>
              <footer className="pt-2 border-t border-outline-variant">
                <Link
                  href={buildEditionHref(basePath, '/spiritual-bracelets')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
                >
                  <span>Explore Bracelets</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4">
              <div className="overflow-hidden rounded-[8px]">
                <SacredImage
                  src={IMAGES.gems}
                  fallbackImage={FALLBACK_IMAGES.gems}
                  alt="Certified Vedic Astrological Gems"
                  sizes="100vw"
                  containerClassName="relative w-full h-44"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[12px] leading-[16px] font-medium text-secondary">
                  Planetary Ratna
                </span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Certified Gems
                </h3>
                <p className="text-[14px] leading-[22px] text-on-surface-variant">
                  Lab-certified Pukhraj, Neelam, Moonga, and Panna matched to your birth chart.
                </p>
              </div>
              <footer className="pt-2 border-t border-outline-variant">
                <Link
                  href={buildEditionHref(basePath, '/certified-gems')}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
                >
                  <span>Explore Certified Gems</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </footer>
            </article>
          </div>
        </RevealSection>

        {/* Mobile YouTube Channel Section */}
        <RevealSection
          id="youtube"
          className="bg-surface-container-low border-y border-outline-variant px-4 py-8 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
              Video Teachings
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Astrology with Anjan on YouTube
            </h2>
          </div>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-2.5"
          >
            <div className="overflow-hidden rounded-[8px]">
              <SacredImage
                src={IMAGES.ytKundali}
                fallbackImage={FALLBACK_IMAGES.ytKundali}
                alt="Kundali Reading & Planetary Transits"
                sizes="100vw"
                containerClassName="relative w-full h-40"
                className="object-cover"
              />
            </div>
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
              Saturn &amp; Jupiter Transits in Your Chart
            </h3>
            <p className="text-[14px] leading-[22px] text-on-surface-variant">
              Watch planetary readings and practical remedies on our channel.
            </p>
          </a>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant"
          >
            <PlayCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="text-[14px] font-medium">Open YouTube Channel</span>
          </a>
        </RevealSection>

        {/* Mobile Chambers & Booking */}
        <RevealSection id="chambers" className="px-4 py-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] leading-[16px] tracking-[0.3px] font-medium text-secondary uppercase">
              Visit or Call
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Chambers &amp; Contact
            </h2>
          </div>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex items-start gap-2.5">
            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                Chinsurah Chamber
              </h3>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Chinsurah, Hooghly — Prior appointment required.
              </p>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex items-start gap-2.5">
            <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-headline text-[16px] leading-[24px] font-semibold text-on-surface">
                Hind Motor Chamber
              </h3>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Hind Motor, Hooghly — In-person consultations &amp; remedies.
              </p>
            </div>
          </article>

          <a
            href={CONTACT_PHONE_HREF}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono text-[14px] font-medium tabular-nums">
              {CONTACT_PHONE_DISPLAY}
            </span>
          </a>

          <Link
            href={buildEditionHref(basePath, '/contact')}
            className="inline-flex items-center justify-center gap-1.5 text-[14px] font-medium text-primary py-1"
          >
            <span>View chamber hours &amp; send inquiry</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <div
            id="book-consultation"
            className="mt-2 bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4"
          >
            <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
              Quick Consultation Request
            </h3>
            <HomeBookingForm />
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="mobile"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="home"
      />
    </>
  );
}

export function MobileContactView({
  basePath = '',
  switcherEdition = 'auto',
}: ViewProps) {
  return (
    <>
      <SiteHeader
        edition="mobile"
        activeSection="chambers"
        basePath={basePath}
        bookAnchor="/contact#contact-form"
      />

      <main id="top" className="flex-1">
        {/* Page Header (matches Stitch Contact___Location___Mobile.html) */}
        <section className="px-4 pt-8 pb-6 flex flex-col gap-4 hero-reveal">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium">
              Chinsurah
            </span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium">
              Hind Motor
            </span>
          </div>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.25px] font-semibold text-on-surface text-balance">
            Chambers &amp; Direct Contact
          </h1>

          <p className="text-[14px] leading-[22px] text-on-surface-variant text-pretty">
            Visit Anjan in person at Chinsurah or Hind Motor, or connect on WhatsApp and phone for
            Kundali readings and remedies.
          </p>

          <div className="flex flex-col gap-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary transition-transform duration-150 active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-[14px] font-medium">
                WhatsApp {CONTACT_PHONE_DISPLAY}
              </span>
            </a>
            <a
              href={CONTACT_PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant transition-transform duration-150 active:scale-[0.98]"
            >
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="text-[14px] font-medium">
                Call {CONTACT_PHONE_DISPLAY}
              </span>
            </a>
          </div>
        </section>

        <RevealSection className="bg-surface-container-low border-y border-outline-variant px-4 py-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] tracking-[0.3px] font-medium text-secondary uppercase">
              In-Person Locations
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Hooghly Chambers
            </h2>
          </div>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[12px] font-medium text-secondary">Chamber I</span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Chinsurah Chamber
                </h3>
              </div>
              <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-1">
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Chinsurah, Hooghly (near Chinsurah Station).
              </p>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Tue, Thu &amp; Sat •{' '}
                <span className="font-mono text-[14px] font-medium text-on-surface tabular-nums">
                  10:00 AM – 1:30 PM
                </span>
              </p>
            </div>
            <footer className="pt-2 border-t border-outline-variant">
              <a
                href={buildWhatsAppUrl(
                  'Namaskar Anjan Ji, I would like to book Chinsurah Chamber.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
              >
                <span>Book Chinsurah Visit</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </footer>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[12px] font-medium text-secondary">Chamber II</span>
                <h3 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
                  Hind Motor Chamber
                </h3>
              </div>
              <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-1">
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Hind Motor, Hooghly (near Hind Motor Station).
              </p>
              <p className="text-[14px] leading-[22px] text-on-surface-variant">
                Wed, Fri &amp; Sun •{' '}
                <span className="font-mono text-[14px] font-medium text-on-surface tabular-nums">
                  10:30 AM – 2:00 PM
                </span>
              </p>
            </div>
            <footer className="pt-2 border-t border-outline-variant">
              <a
                href={buildWhatsAppUrl(
                  'Namaskar Anjan Ji, I would like to book Hind Motor Chamber.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
              >
                <span>Book Hind Motor Visit</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </footer>
          </article>
        </RevealSection>

        <RevealSection id="contact-form" className="px-4 py-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] tracking-[0.3px] font-medium text-secondary uppercase">
              Appointment
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              Send Inquiry
            </h2>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4">
            <ContactBookingForm />
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="mobile"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug="contact"
      />
    </>
  );
}

interface MobileRemedyViewProps extends ViewProps {
  content: RemedyPageContent;
}

export function MobileRemedyView({
  content,
  basePath = '',
  switcherEdition = 'auto',
}: MobileRemedyViewProps) {
  return (
    <>
      <SiteHeader
        edition="mobile"
        activeSection="remedies"
        basePath={basePath}
        bookAnchor="/#book-consultation"
      />

      <main id="top" className="flex-1">
        <section className="px-4 py-8 flex flex-col gap-5">
          <Link
            href={buildEditionHref(basePath, '/#remedies')}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-secondary hover:text-primary"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Sacred Offerings</span>
          </Link>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-[12px] p-2">
            <div className="overflow-hidden rounded-[8px]">
              <SacredImage
                src={content.imageUrl}
                fallbackImage={content.fallbackImage}
                fallbackLabel={content.fallbackLabel}
                fallbackSubtitle={content.fallbackSubtitle}
                alt={content.imageAlt}
                priority
                sizes="100vw"
                containerClassName="relative w-full h-64"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {content.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center px-3.5 py-1 rounded-full bg-surface-container-low border border-outline-variant text-secondary text-[12px] font-medium"
              >
                {badge}
              </span>
            ))}
          </div>

          <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.25px] font-semibold text-on-surface text-balance">
            {content.title}
          </h1>

          <p className="text-[14px] leading-[22px] text-on-surface-variant text-pretty">
            {content.summary}
          </p>

          <div className="flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(content.orderWhatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary text-[14px] font-medium"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order via WhatsApp</span>
            </a>

            <a
              href={CONTACT_PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant text-[14px] font-medium"
            >
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Call {CONTACT_PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>

        <RevealSection className="bg-surface-container-low border-y border-outline-variant px-4 py-8 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[12px] tracking-[0.3px] font-medium text-secondary uppercase">
              {content.sectionKicker}
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] font-semibold text-on-surface">
              {content.sectionHeading}
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {content.items.map((item) => (
              <article
                key={item.title}
                className="bg-surface-container-lowest border border-outline-variant rounded-[8px] p-4 flex flex-col gap-3"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-secondary">{item.kicker}</span>
                  <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
                <footer className="pt-2 border-t border-outline-variant">
                  <a
                    href={buildWhatsAppUrl(item.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
                  >
                    <span>Inquire on WhatsApp</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </footer>
              </article>
            ))}
          </div>
        </RevealSection>

        <RevealSection className="px-4 py-8 flex flex-col gap-4">
          <h2 className="font-headline text-[22px] leading-[28px] font-semibold text-on-surface">
            Explore Other Remedies
          </h2>
          <div className="flex flex-col gap-2.5">
            {content.otherLinks.map((link) => (
              <Link
                key={link.href}
                href={buildEditionHref(basePath, link.href)}
                className="w-full inline-flex items-center justify-center px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant text-[14px] font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </RevealSection>
      </main>

      <SiteFooter
        edition="mobile"
        basePath={basePath}
        switcherEdition={switcherEdition}
        pageSlug={content.slug}
      />
    </>
  );
}
