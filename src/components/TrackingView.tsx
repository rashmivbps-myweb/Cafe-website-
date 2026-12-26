import { FormEvent, useState } from 'react';
import { Check, ExternalLink, Search } from 'lucide-react';
import { CAFE_INFO, ORDER_STATUS_STEPS, SAMPLE_ORDER } from '../data/cafeData';
import { OrderStatusStep, TrackedOrder } from '../types';

interface TrackingViewProps {
  orders: TrackedOrder[];
  activeOrderId: string | null;
  onSelectOrder: (orderId: string) => void;
  onAdvanceOrderStatus: (orderId: string) => void;
  onExploreMenu: () => void;
}

const MODE_LABELS: Record<TrackedOrder['mode'], string> = {
  delivery: 'Direct WhatsApp Delivery',
  takeaway: 'Counter Takeaway',
  'dine-in': 'Dine-in Table Service',
};

export function TrackingView({
  orders,
  activeOrderId,
  onSelectOrder,
  onAdvanceOrderStatus,
  onExploreMenu,
}: TrackingViewProps) {
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');

  const allOrders = orders.length > 0 ? orders : [SAMPLE_ORDER];
  const currentOrder =
    allOrders.find((o) => o.id.toLowerCase() === (activeOrderId || '').toLowerCase()) ||
    allOrders[0];

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim().toUpperCase();
    if (!cleaned) return;
    const match = allOrders.find((o) => o.id.toUpperCase() === cleaned);
    if (match) {
      setLookupError('');
      onSelectOrder(match.id);
    } else if (cleaned === SAMPLE_ORDER.id) {
      setLookupError('');
      onSelectOrder(SAMPLE_ORDER.id);
    } else {
      setLookupError(
        `No order found with code "${cleaned}". Try ${SAMPLE_ORDER.id} or place a direct order from our menu.`
      );
    }
  };

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <header className="max-w-2xl mb-8 flex flex-col gap-2">
          <p className="font-label text-label-md text-light-secondary">
            Direct Order Lookup
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Track Your Cherie 108 Order
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Enter your order reference from WhatsApp or view your recent order saved in this
            browser.
          </p>
        </header>

        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3 mb-4">
          <label className="relative flex-1">
            <span className="sr-only">Order reference ID</span>
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => {
                setLookupInput(e.target.value);
                if (lookupError) setLookupError('');
              }}
              placeholder={`Enter order code (e.g. ${SAMPLE_ORDER.id})`}
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-2.5 rounded-full font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            Find Order
          </button>
        </form>

        {lookupError && (
          <p role="alert" className="font-body text-body-sm text-light-error mb-4">
            {lookupError}
          </p>
        )}

        {allOrders.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="font-label text-label-md text-light-on-surface-variant mr-1">
              Recent orders:
            </span>
            {allOrders.map((order) => {
              const isSelected = order.id === currentOrder.id;
              return (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => onSelectOrder(order.id)}
                  className={`px-3 py-1 rounded-full font-label text-label-md tabular-nums transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-variant'
                  }`}
                >
                  {order.id}
                </button>
              );
            })}
          </div>
        )}

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  Order {currentOrder.id}
                </h2>
                {currentOrder.id === SAMPLE_ORDER.id && orders.length === 0 && (
                  <span className="font-label text-label-md text-light-secondary">
                    · Sample order
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {currentOrder.customerName} · {MODE_LABELS[currentOrder.mode]} ·{' '}
                {currentOrder.createdAt}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {currentOrder.tableOrAddress}
              </p>
            </div>

            <div className="sm:text-right flex flex-col gap-1">
              <span className="font-label text-label-md text-light-secondary">
                {ORDER_STATUS_STEPS[currentOrder.statusStep].title}
              </span>
              <span className="font-title text-title-lg text-light-on-surface tabular-nums">
                ₹{currentOrder.total}
              </span>
            </div>
          </div>

          <ol className="py-6 flex flex-col gap-5 border-b border-light-outline-variant">
            {ORDER_STATUS_STEPS.map((step, index) => {
              const stepIdx = index as OrderStatusStep;
              const isDone = stepIdx < currentOrder.statusStep;
              const isCurrent = stepIdx === currentOrder.statusStep;
              return (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 border font-label text-label-md tabular-nums ${
                      isDone
                        ? 'bg-light-primary border-light-primary text-light-on-primary'
                        : isCurrent
                        ? 'bg-light-secondary-container border-light-secondary text-light-primary'
                        : 'bg-light-surface border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    {isDone ? (
                      <Check className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <p
                      className={`font-title text-title-md ${
                        isCurrent || isDone
                          ? 'text-light-on-surface'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="py-6 border-b border-light-outline-variant">
            <h3 className="font-label text-label-lg text-light-on-surface mb-3">
              Order Summary
            </h3>
            <ul className="flex flex-col gap-2">
              {currentOrder.items.map((line) => (
                <li
                  key={`${currentOrder.id}-${line.name}`}
                  className="flex items-center justify-between gap-4 font-body text-body-md text-light-on-surface"
                >
                  <span>
                    {line.name}{' '}
                    <span className="text-light-on-surface-variant tabular-nums">
                      × {line.quantity}
                    </span>
                  </span>
                  <span className="tabular-nums text-light-secondary">
                    ₹{line.price * line.quantity}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={currentOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-full font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <span>Message {CAFE_INFO.brandName}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              {currentOrder.statusStep < 3 && (
                <button
                  type="button"
                  onClick={() => onAdvanceOrderStatus(currentOrder.id)}
                  className="inline-flex items-center justify-center border border-light-outline-variant bg-light-surface text-light-on-surface px-4 py-2.5 rounded-full font-label text-label-md hover:bg-light-surface-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  Update Progress
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onExploreMenu}
              className="font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              Back to Menu
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
