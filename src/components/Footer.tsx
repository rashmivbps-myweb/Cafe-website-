import { MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function Footer() {
  return (
    <footer id="contact" className="bg-espresso-dark text-light-inverse-on-surface py-8">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-headline text-title-lg text-light-on-primary">
            {CAFE_INFO.fullTitle}
          </h3>
          <p className="font-body text-body-md text-light-inverse-on-surface">
            {CAFE_INFO.addressFull}
          </p>
          <p className="font-body text-body-sm text-gold-accent">{CAFE_INFO.hours}</p>
          <div className="pt-1.5">
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-gold-accent hover:text-light-on-primary transition-colors duration-150 ease-out"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 md:text-right">
          <p className="font-label text-label-lg text-light-on-primary">
            Direct Orders &amp; Party Inquiries
          </p>
          <p className="font-body text-body-md text-light-inverse-on-surface tabular-nums">
            WhatsApp: {CAFE_INFO.whatsappDisplay}
          </p>
          <p className="font-body text-body-sm text-light-on-primary-container">
            Dine-in · Takeaway · Direct WhatsApp Delivery
          </p>
        </div>
      </div>
    </footer>
  );
}
