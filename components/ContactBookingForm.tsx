'use client';

import { useState, type FormEvent } from 'react';
import { MessageCircle, Phone, Check, Copy, ExternalLink } from 'lucide-react';
import {
  CONTACT_PHONE_HREF,
  buildWhatsAppUrl,
} from '@/lib/site-data';

export function ContactBookingForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [chamber, setChamber] = useState('Chinsurah Chamber');
  const [topic, setTopic] = useState('Janma Kundali Consultation');
  const [notes, setNotes] = useState('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();
    if (!trimmedName) return;

    const phonePart = trimmedPhone ? ` (${trimmedPhone})` : '';
    const notesPart = trimmedNotes ? `. Details: ${trimmedNotes}` : '.';
    const msg = `Namaskar Anjan Ji, I am ${trimmedName}${phonePart}. Purpose: ${topic} at ${chamber}${notesPart}`;
    setPreparedMessage(msg);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-name"
            className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-on-surface"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Anirban Mukherjee"
            className="w-full rounded-[8px] border border-outline-variant bg-surface px-4 py-2 text-[14px] leading-[22px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-phone"
            className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-on-surface"
          >
            Your Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98300 00000"
            className="w-full rounded-[8px] border border-outline-variant bg-surface px-4 py-2 font-mono text-[14px] leading-[20px] font-medium text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-chamber"
            className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-on-surface"
          >
            Preferred Location
          </label>
          <select
            id="contact-chamber"
            value={chamber}
            onChange={(e) => setChamber(e.target.value)}
            className="w-full rounded-[8px] border border-outline-variant bg-surface px-4 py-2 text-[14px] leading-[22px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          >
            <option value="Chinsurah Chamber">Chinsurah Chamber</option>
            <option value="Hind Motor Chamber">Hind Motor Chamber</option>
            <option value="Phone / WhatsApp Consultation">Phone / WhatsApp Consultation</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-topic"
            className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-on-surface"
          >
            Purpose of Visit
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-[8px] border border-outline-variant bg-surface px-4 py-2 text-[14px] leading-[22px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          >
            <option value="Janma Kundali Consultation">Janma Kundali Consultation</option>
            <option value="Siddha Kabach Inquiry">Siddha Kabach Inquiry</option>
            <option value="Spiritual Bracelet Inquiry">Spiritual Bracelet Inquiry</option>
            <option value="Certified Gems Inquiry">Certified Gems Inquiry</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="contact-notes"
          className="text-[14px] leading-[20px] tracking-[0.2px] font-medium text-on-surface"
        >
          Birth Date, Time &amp; Question (Optional)
        </label>
        <textarea
          id="contact-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share date, time, and place of birth or preferred day to visit..."
          className="w-full rounded-[8px] border border-outline-variant bg-surface px-4 py-2 text-[14px] leading-[22px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
            Send via WhatsApp
          </span>
        </button>

        <a
          href={CONTACT_PHONE_HREF}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors duration-150 ease-out active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <span className="text-[14px] leading-[20px] tracking-[0.2px] font-medium">
            Call Now
          </span>
        </a>
      </div>

      {preparedMessage && (
        <div
          role="status"
          className="mt-1 p-4 rounded-[8px] bg-surface-container-low border border-outline-variant flex flex-col gap-3"
        >
          <p className="text-[14px] leading-[22px] text-secondary font-medium">
            Prepared WhatsApp request for {name.trim()} ({chamber}):
          </p>
          <p className="text-[13px] leading-[20px] text-on-surface bg-surface-container-lowest border border-outline-variant rounded-[4px] p-3">
            {preparedMessage}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(preparedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-primary text-on-primary hover:bg-primary-container text-[13px] font-medium transition-colors"
            >
              <span>Open WhatsApp (+91 89104 44987)</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container text-[13px] font-medium transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
