import { FormEvent, useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { buildWhatsAppUrl, EVENT_PACKAGES } from '../data/cafeData';
import { ReservationRecord } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface EventsViewProps {
  onSaveReservation: (reservation: ReservationRecord) => void;
}

export function EventsView({ onSaveReservation }: EventsViewProps) {
  const [selectedPackageId, setSelectedPackageId] = useState(EVENT_PACKAGES[0].id);
  const [hostName, setHostName] = useState('');
  const [guestCount, setGuestCount] = useState('10');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  const selectedPackage =
    EVENT_PACKAGES.find((pkg) => pkg.id === selectedPackageId) || EVENT_PACKAGES[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedHost = hostName.trim();
    const trimmedDate = eventDate.trim();
    const parsedGuests = Math.max(4, Math.min(40, Number(guestCount) || 10));
    if (!trimmedHost || !trimmedDate) return;

    const id = `EV-${Math.floor(1000 + Math.random() * 9000)}`;
    const estimatedTotal = parsedGuests * selectedPackage.pricePerGuest;
    const message = [
      `Hi Cherie 108! I would like to inquire about a private event.`,
      `Ref: ${id}`,
      `Package: ${selectedPackage.name}`,
      `Host: ${trimmedHost}`,
      `Guests: ${parsedGuests}`,
      `Date & Time: ${trimmedDate}`,
      `Estimated Budget: ₹${estimatedTotal}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const record: ReservationRecord = {
      id,
      name: trimmedHost,
      guests: parsedGuests,
      time: trimmedDate,
      occasion: 'Special Event',
      packageName: selectedPackage.name,
      notes: notes.trim(),
      createdAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      whatsappUrl: buildWhatsAppUrl(message),
    };

    onSaveReservation(record);
    setConfirmed(record);
    setNotes('');
  };

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <header className="max-w-2xl mb-10 flex flex-col gap-2">
          <p className="font-label text-label-md text-light-secondary">
            Private Dining &amp; Celebrations
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Host Your Gathering at Cherie 108
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            From candlelit birthday dinners to acoustic coffee socials, choose a curated table
            package and coordinate every detail directly on WhatsApp.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 mb-12 items-stretch">
          {EVENT_PACKAGES.map((pkg) => {
            const isSelected = pkg.id === selectedPackageId;
            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between bg-light-surface-container-lowest rounded-xl overflow-hidden border transition-all duration-150 ease-out ${
                  isSelected
                    ? 'border-light-primary ring-2 ring-light-secondary-container'
                    : 'border-light-outline-variant'
                }`}
              >
                <div>
                  <div className="aspect-[4/3] bg-light-surface-container-high overflow-hidden">
                    <ImageWithFallback
                      src={pkg.image}
                      alt={pkg.name}
                      fallbackLabel={pkg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-title text-title-lg text-light-on-surface">
                        {pkg.name}
                      </h2>
                      <span className="font-body text-title-md text-light-secondary tabular-nums whitespace-nowrap shrink-0">
                        ₹{pkg.pricePerGuest}/guest
                      </span>
                    </div>
                    <p className="font-label text-label-md text-light-on-surface-variant">
                      {pkg.guestRange}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {pkg.summary}
                    </p>
                    <ul className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant">
                      {pkg.includes.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2 font-body text-body-sm text-light-on-surface"
                        >
                          <Check
                            className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`w-full py-2.5 px-4 rounded-full font-label text-label-lg transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary'
                    }`}
                  >
                    {isSelected ? 'Selected Package' : 'Select Package'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
          <header className="mb-6 flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Request {selectedPackage.name}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Estimated total: ₹
              {(Math.max(1, Number(guestCount) || 0) * selectedPackage.pricePerGuest).toLocaleString(
                'en-IN'
              )}{' '}
              for {Math.max(1, Number(guestCount) || 0)} guests · No online advance required
            </p>
          </header>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Your Name</span>
                <input
                  type="text"
                  required
                  value={hostName}
                  onChange={(e) => setHostName(e.target.value)}
                  placeholder="e.g. Meera Verma"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Guest Count</span>
                <input
                  type="number"
                  min={4}
                  max={40}
                  required
                  inputMode="numeric"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none tabular-nums"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred Date &amp; Time
              </span>
              <input
                type="text"
                required
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                placeholder="e.g. Saturday, 7:30 PM"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Decor or Cake Notes (optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Warm white balloons, eggless cake message, seating preference..."
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none resize-none"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 rounded-full font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
            >
              Prepare Event Inquiry for WhatsApp
            </button>
          </form>

          {confirmed && (
            <div
              role="status"
              className="mt-6 pt-5 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="font-label text-label-lg text-light-primary">
                  Inquiry Ready · {confirmed.id}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {confirmed.packageName} · {confirmed.guests} guests · {confirmed.time}
                </p>
              </div>
              <a
                href={confirmed.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-light-secondary text-light-on-secondary px-5 py-2.5 rounded-full font-label text-label-md hover:bg-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
