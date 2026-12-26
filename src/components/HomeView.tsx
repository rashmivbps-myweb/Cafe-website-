import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Plus, Star } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CAFE_INFO,
  ESPRESSO_IMAGE,
  EVENING_IMAGE,
  HERO_IMAGE,
  MENU_CATEGORIES,
  MENU_ITEMS,
} from '../data/cafeData';
import { MenuCategory, MenuItem, PageView, ReservationRecord } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeViewProps {
  onAddToBag: (item: MenuItem) => void;
  onSaveReservation: (reservation: ReservationRecord) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  recentReservation: ReservationRecord | null;
  bagQuantities: Record<string, number>;
}

export function HomeView({
  onAddToBag,
  onSaveReservation,
  onNavigate,
  recentReservation,
  bagQuantities,
}: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const handleAdd = (item: MenuItem) => {
    onAddToBag(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1000);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const parsedGuests = Math.max(1, Math.min(30, Number(guestCount) || 1));
    const trimmedTime = visitTime.trim();
    if (!trimmedName || !trimmedTime) return;

    const id = `TB-${Math.floor(1000 + Math.random() * 9000)}`;
    const message = `Hi! I want to reserve a table at Cherie 108.\nRef: ${id}\nName: ${trimmedName}\nGuests: ${parsedGuests}\nTime: ${trimmedTime}`;

    const record: ReservationRecord = {
      id,
      name: trimmedName,
      guests: parsedGuests,
      time: trimmedTime,
      createdAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      whatsappUrl: buildWhatsAppUrl(message),
    };

    onSaveReservation(record);
    setGuestName('');
    setGuestCount('');
    setVisitTime('');
  };

  const copyReservationText = async (res: ReservationRecord) => {
    const text = `Hi! I want to reserve a table at Cherie 108. Ref: ${res.id}, Name: ${res.name}, Guests: ${res.guests}, Time: ${res.time}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(res.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="py-8 sm:py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 md:gap-10 items-center">
          <div className="flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-1.5 bg-light-secondary-container text-light-on-secondary-container px-4 py-1.5 rounded-full font-label text-label-md">
              <Star className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
              <span>{CAFE_INFO.ratingLabel}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Crafted Coffee, Wood-Fired Bites &amp; Cozy Evenings.
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Experience Aligarh&rsquo;s favorite hangout spot. Explore our digital menu, book your
              table in seconds, or order directly on WhatsApp with zero extra fees.
            </p>

            <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 rounded-full font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Explore Menu
              </a>

              <a
                href={buildWhatsAppUrl('Hi Cherie 108! I would like to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-light-primary bg-light-surface text-light-primary px-6 py-3 rounded-full font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 min-h-[44px]"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg aspect-[4/3] bg-light-surface-container-high border border-light-outline-variant">
            <ImageWithFallback
              src={HERO_IMAGE}
              alt="Warm, inviting interior of Cherie 108 Café & Kitchen in Aligarh with ambient lighting and wood-fired oven"
              className="w-full h-full object-cover"
              fallbackLabel="Cherie 108 Interior"
            />
          </div>
        </div>
      </section>

      {/* Filterable Digital Menu Section */}
      <section
        id="menu"
        className="py-12 md:py-14 bg-light-surface-container-lowest border-y border-light-outline-variant scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-xl mx-auto flex flex-col gap-1.5 mb-8">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Signature Digital Menu
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Tap any dish to order directly via WhatsApp or scan QR at your table.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div
            role="group"
            aria-label="Menu categories"
            className="flex justify-center gap-2 mb-8 flex-wrap"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center justify-center px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Menu Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 items-stretch">
            {visibleItems.map((item) => {
              const itemWaUrl = buildWhatsAppUrl(
                `Hi Cherie 108! I would like to order ${item.name} (₹${item.price}).`
              );
              const qtyInBag = bagQuantities[item.id] || 0;
              const isJustAdded = justAddedId === item.id;

              return (
                <article
                  key={item.id}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-4 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {item.name}
                      </h3>
                      <span className="font-body text-title-md text-light-secondary tabular-nums shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <a
                      href={itemWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 bg-light-surface-variant text-light-primary py-2.5 px-4 rounded-md font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 ease-out whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                    >
                      <span>+ Order on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className="inline-flex w-full items-center justify-center gap-1.5 text-light-secondary hover:text-light-primary py-1.5 font-label text-label-md transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-md"
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Added to order list</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="tabular-nums">
                            {qtyInBag > 0
                              ? `Add another (${qtyInBag} added)`
                              : 'Add to multi-item order'}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Website Discovery Strip (Ambience & Events) */}
      <section className="py-12 md:py-14 border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-6">
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col sm:flex-row items-stretch hover:border-light-outline transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-light-surface-container-high shrink-0">
              <ImageWithFallback
                src={ESPRESSO_IMAGE}
                alt="Espresso bar and hazelnut cold brew at Cherie 108"
                fallbackLabel="Ambience"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 flex flex-col justify-between gap-3">
              <div>
                <p className="font-label text-label-md text-light-secondary">Ambience</p>
                <h2 className="font-title text-title-lg text-light-on-surface mt-1">
                  Explore the Gallery
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">
                  Step inside our Centre Point dining room, espresso bar, and wood-fired kitchen.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary group-hover:translate-x-0.5 transition-transform">
                <span>View photos</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="group text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col sm:flex-row items-stretch hover:border-light-outline transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <div className="sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-light-surface-container-high shrink-0">
              <ImageWithFallback
                src={EVENING_IMAGE}
                alt="Candlelit evening celebration table at Cherie 108"
                fallbackLabel="Private Events"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 flex flex-col justify-between gap-3">
              <div>
                <p className="font-label text-label-md text-light-secondary">Celebrations</p>
                <h2 className="font-title text-title-lg text-light-on-surface mt-1">
                  Special Event Bookings
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1.5">
                  Curated birthday corners, group dinners, and acoustic evenings for 6 to 30 guests.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary group-hover:translate-x-0.5 transition-transform">
                <span>See event packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Table Reservation Section */}
      <section id="reserve" className="py-12 md:py-14 scroll-mt-16">
        <div className="max-w-xl mx-auto px-4">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
            <header className="text-center flex flex-col gap-1.5 mb-6">
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Book a Table or Birthday Celebration
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Instant confirmation on WhatsApp — no waiting in line.
              </p>
            </header>

            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Your Name</span>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors min-h-[44px]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Guests</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    required
                    inputMode="numeric"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    placeholder="e.g. 4"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors tabular-nums min-h-[44px]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Date &amp; Time
                  </span>
                  <input
                    type="text"
                    required
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    placeholder="e.g. Today 8 PM"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors min-h-[44px]"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-full font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 ease-out mt-1 cursor-pointer min-h-[48px]"
              >
                Confirm Booking via WhatsApp
              </button>
            </form>

            {recentReservation && (
              <div
                role="status"
                className="mt-6 pt-5 border-t border-light-outline-variant flex flex-col gap-3"
              >
                <div>
                  <p className="font-label text-label-lg text-light-primary">
                    Reservation Ready · {recentReservation.id}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {recentReservation.name} · {recentReservation.guests} guests ·{' '}
                    {recentReservation.time}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={recentReservation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-light-secondary text-light-on-secondary px-4 py-2 rounded-full font-label text-label-md hover:bg-light-primary transition-colors whitespace-nowrap min-h-[40px]"
                  >
                    <span>Send on WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => copyReservationText(recentReservation)}
                    className="inline-flex items-center justify-center gap-1.5 border border-light-outline-variant bg-light-surface text-light-on-surface px-4 py-2 rounded-full font-label text-label-md hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                  >
                    {copiedId === recentReservation.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
