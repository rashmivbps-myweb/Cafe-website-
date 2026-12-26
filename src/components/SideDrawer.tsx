import { useEffect } from 'react';
import {
  Bike,
  Images,
  PartyPopper,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { PageView } from '../types';

interface SideDrawerProps {
  open: boolean;
  activeView: PageView;
  bagCount: number;
  onClose: () => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenBag: () => void;
}

export function SideDrawer({
  open,
  activeView,
  bagCount,
  onClose,
  onNavigate,
  onOpenBag,
}: SideDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const links: {
    id: PageView;
    label: string;
    sectionId?: string;
    icon: typeof Images;
  }[] = [
    { id: 'home', label: 'Signature Menu', sectionId: 'menu', icon: UtensilsCrossed },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'tracking', label: 'Tracking', icon: Bike },
    { id: 'events', label: 'Special Event Reservation', icon: PartyPopper },
  ];

  return (
    <div id="cafeSideDrawer" className="fixed inset-0 z-50 flex">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-espresso-dark/40 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />
      <aside
        aria-label="Quick options"
        className="relative z-10 w-72 max-w-[85vw] min-h-screen bg-light-surface border-r border-light-outline-variant shadow-xl p-6 flex flex-col justify-between"
      >
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
            <span className="font-headline text-title-lg text-light-primary">
              {CAFE_INFO.brandName}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick navigation menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Cafe quick options" className="flex flex-col gap-2.5">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = activeView === link.id;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id, link.sectionId);
                    onClose();
                  }}
                  className={`flex items-center gap-4 px-4 py-3 rounded-lg border text-left transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                    isActive
                      ? 'bg-light-surface-variant border-light-secondary/40 text-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-variant hover:text-light-primary'
                  }`}
                >
                  <Icon className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <span className="font-body text-title-md">{link.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:bg-light-surface-variant hover:text-light-primary transition-colors duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary mt-2"
            >
              <span className="flex items-center gap-4">
                <ShoppingBag className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                <span className="font-body text-title-md">Order Bag</span>
              </span>
              <span className="font-label text-label-md text-light-secondary tabular-nums">
                {bagCount}
              </span>
            </button>
          </nav>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-4">
          {CAFE_INFO.addressShort} · {CAFE_INFO.hoursCompact}
        </p>
      </aside>
    </div>
  );
}
