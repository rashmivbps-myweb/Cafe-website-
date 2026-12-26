export type PageView = 'home' | 'gallery' | 'events' | 'tracking';

export type MenuCategory = 'all' | 'coffee' | 'mains' | 'desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  price: number;
  description: string;
  image: string;
  note?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type OrderMode = 'delivery' | 'takeaway' | 'dine-in';

export type OrderStatusStep = 0 | 1 | 2 | 3;

export interface TrackedOrder {
  id: string;
  customerName: string;
  mode: OrderMode;
  tableOrAddress: string;
  items: {
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  statusStep: OrderStatusStep;
  createdAt: string;
  whatsappUrl: string;
}

export interface ReservationRecord {
  id: string;
  name: string;
  guests: number;
  time: string;
  occasion?: string;
  packageName?: string;
  notes?: string;
  createdAt: string;
  whatsappUrl: string;
}

export type GalleryCategory = 'all' | 'interior' | 'coffee' | 'kitchen' | 'desserts' | 'evenings';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
}

export interface EventPackage {
  id: string;
  name: string;
  guestRange: string;
  pricePerGuest: number;
  summary: string;
  includes: string[];
  image: string;
}
