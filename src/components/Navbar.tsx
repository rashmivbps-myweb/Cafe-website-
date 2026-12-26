import { MoreVertical } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { PageView } from '../types';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenDrawer: () => void;
  drawerOpen: boolean;
}

const NAV_ITEMS: { id: PageView; label: string; sectionId?: string }[] = [
  { id: 'home', label: 'Menu', sectionId: 'menu' },
  { id: 'gallery', label: 'Ambience' },
  { id: 'events', label: 'Events' },
  { id: 'tracking', label: 'Track Order' },
];

export function Navbar({ activeView, onNavigate, onOpenDrawer, drawerOpen }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 min-w-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open quick navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="cafeSideDrawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-primary hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 ease-out cursor-pointer shrink-0"
          >
            <MoreVertical className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-headline text-xl sm:text-headline-md font-bold text-light-primary hover:text-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm"
          >
            {CAFE_INFO.brandName}
          </button>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id, item.sectionId)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer pb-0.5 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-sm ${
                  isActive
                    ? 'text-light-primary border-light-secondary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('home', 'reserve')}
          className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-3.5 sm:px-5 py-2.5 sm:py-2 rounded-full font-label text-[13px] sm:text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          Reserve Table
        </button>
      </div>
    </header>
  );
}
