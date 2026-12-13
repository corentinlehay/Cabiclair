import { useRef, useState } from 'react';
import { ArrowUpRight, CalendarDays, Copy, Check, Mail, Phone, MessageCircle } from 'lucide-react';
import { LINKS, CONTACT_COPY } from '@/content';
import { loadCalInline } from '@/lib/cal';

interface ContactProps {
  headingTag?: 'h1' | 'h2';
}

export default function Contact({ headingTag = 'h2' }: ContactProps) {
  const [calOn, setCalOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const loaded = useRef(false);

  const openCal = () => {
    setCalOn(true);
    if (!loaded.current) {
      loaded.current = true;
      requestAnimationFrame(() => {
        try {
          loadCalInline('#cal-inline');
        } catch {
          /* le lien de repli reste disponible */
        }
      });
    }
  };

  const copy = async () => {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyError("Copie automatique indisponible. Sélectionnez l’adresse email ci-dessus pour la copier.");
    }
  };

  const Heading = headingTag;

  return (
    <section id="contact" className="section dark-band" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="eyebrow reveal">{CONTACT_COPY.eyebrow}</p>
        <Heading id="contact-title" className="display reveal mt-6 max-w-[14ch] text-[clamp(2.8rem,9vw,7.5rem)]">
          {CONTACT_COPY.titlePrefix}
          <span className="lueur">{CONTACT_COPY.titleAccent}</span>
        </Heading>
        <p className="reveal mt-8 max-w-xl text-lg text-[hsl(42_20%_78%)]">{CONTACT_COPY.intro}</p>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-[hsl(var(--ivory)/.14)] md:grid-cols-3">
          <div className="bg-[hsl(var(--ink))] p-7">
            <p className="mono flex items-center gap-2 text-[hsl(42_20%_70%)]">
              <Mail size={14} aria-hidden /> Par email
            </p>
            <a href={LINKS.mailto} className="link-u mt-4 inline-block break-all text-lg" data-testid="link-email">
              {LINKS.email}
            </a>
            <div className="mt-4">
              <button
                type="button"
                onClick={copy}
                className="btn btn-ghost !px-4 !py-2 text-sm"
                data-testid="button-copy-email"
              >
                {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                {copied ? 'Copiée' : 'Copier'}
                <span className="sr-only"> (adresse email)</span>
              </button>
              <p className={copyError ? 'mt-3 text-sm' : 'sr-only'} role="status">
                {copyError || (copied ? 'Adresse email copiée' : '')}
              </p>
            </div>
          </div>
          <div className="bg-[hsl(var(--ink))] p-7">
            <p className="mono flex items-center gap-2 text-[hsl(42_20%_70%)]">
              <MessageCircle size={14} aria-hidden /> Par WhatsApp
            </p>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener"
              className="btn btn-ghost mt-4 !py-2.5 text-sm"
              data-testid="link-whatsapp"
            >
              Écrire sur WhatsApp<span className="sr-only"> (nouvel onglet)</span>
            </a>
            <p className="mt-3 text-[hsl(42_20%_70%)]">{LINKS.telLabel}</p>
          </div>
          <div className="bg-[hsl(var(--ink))] p-7">
            <p className="mono flex items-center gap-2 text-[hsl(42_20%_70%)]">
              <Phone size={14} aria-hidden /> Par téléphone
            </p>
            <a href={LINKS.tel} className="link-u mt-4 inline-block text-2xl font-semibold" data-testid="link-phone">
              {LINKS.telLabel}
            </a>
          </div>
        </div>

        <div id="reserver" className="mt-16 rounded-lg border border-[hsl(var(--ivory)/.16)] p-6 md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            {/* Sous la page Contact, le titre principal est un h1 : ce bloc passe alors en h2. */}
            {headingTag === 'h1' ? (
              <h2 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold tracking-tight" style={{ fontStretch: '85%' }}>
                {CONTACT_COPY.bookingTitle}
              </h2>
            ) : (
              <h3 className="text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold tracking-tight" style={{ fontStretch: '85%' }}>
                {CONTACT_COPY.bookingTitle}
              </h3>
            )}
            {!calOn && (
              <button type="button" onClick={openCal} className="btn btn-lueur" data-testid="button-load-cal">
                <CalendarDays size={17} aria-hidden /> {CONTACT_COPY.bookingButton}
              </button>
            )}
          </div>
          {!calOn && <p className="mt-4 max-w-xl text-sm text-[hsl(42_20%_70%)]">{CONTACT_COPY.bookingHint}</p>}
          {calOn && (
            <div
              id="cal-inline"
              className="mt-8 min-h-[560px] overflow-auto rounded-md bg-[hsl(var(--ivory))]"
              data-testid="cal-inline"
            />
          )}
          <p className="mt-6 text-sm text-[hsl(42_20%_78%)]">
            {CONTACT_COPY.fallbackPrompt}{' '}
            <a
              href={LINKS.cal}
              target="_blank"
              rel="noopener"
              className="link-u inline-flex items-center gap-1"
              data-testid="link-cal-fallback"
            >
              {CONTACT_COPY.fallbackLink}
              <ArrowUpRight size={14} aria-hidden />
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
