import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { AmbienceView } from './components/AmbienceView';
import { EventsView } from './components/EventsView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { SideDrawer } from './components/SideDrawer';
import { TrackingView } from './components/TrackingView';
import { SAMPLE_ORDER } from './data/cafeData';
import {
  CartItem,
  MenuItem,
  OrderStatusStep,
  PageView,
  ReservationRecord,
  TrackedOrder,
} from './types';

const STORAGE_KEYS = {
  orders: 'cherie108_orders',
  reservations: 'cherie108_reservations',
  bag: 'cherie108_bag',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getViewFromHash(): PageView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === '/gallery' || hash === 'gallery') return 'gallery';
  if (hash === '/events' || hash === 'events') return 'events';
  if (hash === '/tracking' || hash === 'tracking') return 'tracking';
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(() => getViewFromHash());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  const [bag, setBag] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.bag, []));
  const [orders, setOrders] = useState<TrackedOrder[]>(() =>
    readStorage<TrackedOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [activeOrderId, setActiveOrderId] = useState<string | null>(() => {
    const saved = readStorage<TrackedOrder[]>(STORAGE_KEYS.orders, []);
    return saved[0]?.id ?? SAMPLE_ORDER.id;
  });
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    readStorage<ReservationRecord[]>(STORAGE_KEYS.reservations, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const bagCount = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.quantity, 0),
    [bag]
  );

  const bagTotal = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [bag]
  );

  const bagQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const entry of bag) {
      map[entry.item.id] = entry.quantity;
    }
    return map;
  }, [bag]);

  const handleNavigate = (view: PageView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'home') {
      if (sectionId) {
        window.history.replaceState(null, '', `#${sectionId}`);
        window.setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      } else {
        window.history.replaceState(null, '', '#');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.history.replaceState(null, '', `#/${view}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToBag = (item: MenuItem) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleSaveReservation = (reservation: ReservationRecord) => {
    setReservations((prev) => [reservation, ...prev].slice(0, 10));
  };

  const handlePlaceOrder = (order: TrackedOrder) => {
    setOrders((prev) => [order, ...prev].slice(0, 10));
    setActiveOrderId(order.id);
    handleNavigate('tracking');
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) => {
      const exists = prev.some((o) => o.id === orderId);
      if (!exists && orderId === SAMPLE_ORDER.id) {
        return [
          {
            ...SAMPLE_ORDER,
            statusStep: Math.min(3, SAMPLE_ORDER.statusStep + 1) as OrderStatusStep,
          },
          ...prev,
        ];
      }
      return prev.map((order) =>
        order.id === orderId
          ? {
              ...order,
              statusStep: Math.min(3, order.statusStep + 1) as OrderStatusStep,
            }
          : order
      );
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface overflow-x-clip">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenDrawer={() => setDrawerOpen(true)}
        drawerOpen={drawerOpen}
      />

      <SideDrawer
        open={drawerOpen}
        activeView={activeView}
        bagCount={bagCount}
        onClose={() => setDrawerOpen(false)}
        onNavigate={handleNavigate}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            onAddToBag={handleAddToBag}
            onSaveReservation={handleSaveReservation}
            onNavigate={handleNavigate}
            recentReservation={reservations[0] ?? null}
            bagQuantities={bagQuantities}
          />
        )}

        {activeView === 'gallery' && (
          <AmbienceView onReserveClick={() => handleNavigate('home', 'reserve')} />
        )}

        {activeView === 'events' && (
          <EventsView onSaveReservation={handleSaveReservation} />
        )}

        {activeView === 'tracking' && (
          <TrackingView
            orders={orders}
            activeOrderId={activeOrderId}
            onSelectOrder={setActiveOrderId}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onExploreMenu={() => handleNavigate('home', 'menu')}
          />
        )}
      </main>

      {bagCount > 0 && (
        <div className="sticky bottom-0 z-30 border-t border-light-outline-variant bg-light-surface/95 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-4">
            <p className="font-body text-body-sm sm:text-body-md text-light-on-surface tabular-nums">
              {bagCount} {bagCount === 1 ? 'item' : 'items'} selected · ₹{bagTotal}
            </p>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary px-4 sm:px-5 py-2 rounded-full font-label text-label-md sm:text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Review Order</span>
            </button>
          </div>
        </div>
      )}

      <Footer />

      <OrderBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClearBag={() => setBag([])}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
