import { FormEvent, useEffect, useState } from 'react';
import { ExternalLink, Minus, Plus, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/cafeData';
import { CartItem, OrderMode, TrackedOrder } from '../types';

interface OrderBagDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearBag: () => void;
  onPlaceOrder: (order: TrackedOrder) => void;
}

export function OrderBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onClearBag,
  onPlaceOrder,
}: OrderBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [mode, setMode] = useState<OrderMode>('delivery');
  const [tableOrAddress, setTableOrAddress] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const trimmedName = customerName.trim() || 'Guest';
    const trimmedDetail =
      tableOrAddress.trim() ||
      (mode === 'takeaway'
        ? 'Counter Pickup at Centre Point'
        : mode === 'dine-in'
        ? 'Table to be assigned on arrival'
        : 'Aligarh (Share pin on WhatsApp)');

    const id = `CH-${Math.floor(1100 + Math.random() * 8800)}`;
    const lines = items.map(
      (entry) => `- ${entry.item.name} × ${entry.quantity} (₹${entry.item.price * entry.quantity})`
    );
    const modeText =
      mode === 'delivery'
        ? 'Direct Delivery'
        : mode === 'takeaway'
        ? 'Counter Takeaway'
        : 'Dine-in';

    const message = [
      `Hi Cherie 108! I would like to place an order.`,
      `Order Code: ${id}`,
      `Name: ${trimmedName}`,
      `Type: ${modeText}`,
      `Details: ${trimmedDetail}`,
      '',
      ...lines,
      '',
      `Total: ₹${subtotal}`,
    ].join('\n');

    const newOrder: TrackedOrder = {
      id,
      customerName: trimmedName,
      mode,
      tableOrAddress: trimmedDetail,
      items: items.map((entry) => ({
        name: entry.item.name,
        price: entry.item.price,
        quantity: entry.quantity,
      })),
      total: subtotal,
      statusStep: 0,
      createdAt: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      whatsappUrl: buildWhatsAppUrl(message),
    };

    onPlaceOrder(newOrder);
    onClearBag();
    setCustomerName('');
    setTableOrAddress('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-espresso-dark/40 backdrop-blur-sm"
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Order summary"
        className="relative z-10 w-full max-w-md min-h-screen bg-light-surface border-l border-light-outline-variant shadow-2xl flex flex-col justify-between"
      >
        <div className="p-6 border-b border-light-outline-variant flex items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">Your Order</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Direct WhatsApp ordering with zero extra fees.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order summary"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="py-12 text-center flex flex-col gap-2">
              <p className="font-title text-title-md text-light-on-surface">Your bag is empty</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Add dishes from our digital menu to build a single WhatsApp order.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {items.map(({ item, quantity }) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-4 pb-4 border-b border-light-outline-variant"
                  >
                    <div className="flex flex-col gap-1">
                      <p className="font-title text-title-md text-light-on-surface">{item.name}</p>
                      <p className="font-body text-body-sm text-light-secondary tabular-nums">
                        ₹{item.price * quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <span className="w-5 text-center font-label text-label-md tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <form id="bagCheckoutForm" onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div role="group" aria-label="Order type" className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'delivery', label: 'Delivery' },
                      { id: 'takeaway', label: 'Takeaway' },
                      { id: 'dine-in', label: 'Dine-in' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setMode(option.id)}
                      className={`py-2 px-2 rounded-lg font-label text-label-md border transition-colors cursor-pointer ${
                        mode === option.id
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Your Name</span>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">
                    {mode === 'delivery'
                      ? 'Delivery Address'
                      : mode === 'dine-in'
                      ? 'Table Number (optional)'
                      : 'Pickup Time (optional)'}
                  </span>
                  <input
                    type="text"
                    required={mode === 'delivery'}
                    value={tableOrAddress}
                    onChange={(e) => setTableOrAddress(e.target.value)}
                    placeholder={
                      mode === 'delivery'
                        ? 'e.g. Marris Road, Aligarh'
                        : mode === 'dine-in'
                        ? 'e.g. Table 6'
                        : 'e.g. In 25 minutes'
                    }
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
                  />
                </label>
              </form>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-3">
            <div className="flex items-center justify-between font-title text-title-lg text-light-on-surface">
              <span>Total</span>
              <span className="tabular-nums text-light-secondary">₹{subtotal}</span>
            </div>
            <button
              type="submit"
              form="bagCheckoutForm"
              className="inline-flex w-full items-center justify-center gap-2 bg-light-primary text-light-on-primary py-3 px-6 rounded-full font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              <span>Create Order &amp; Track</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
