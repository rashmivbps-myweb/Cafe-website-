import { EventPackage, GalleryItem, MenuCategory, MenuItem, TrackedOrder } from '../types';

export const CAFE_INFO = {
  brandName: 'Cherie 108',
  fullTitle: 'Cherie 108 — Café & Kitchen',
  addressShort: 'Centre Point / Marris Road, Aligarh',
  addressFull: 'Centre Point / Marris Road, Aligarh, Uttar Pradesh',
  hours: 'Open Daily: 11:00 AM – 11:00 PM',
  hoursCompact: 'Open 11 AM – 11 PM',
  whatsappNumber: '919999999999',
  whatsappDisplay: '+91 99999 99999',
  mapsUrl: 'https://maps.google.com/?q=Centre+Point+Marris+Road+Aligarh+Uttar+Pradesh',
  ratingLabel: '4.5 Rated in Aligarh · Dine-in & Direct Order',
};

export const HERO_IMAGE = '/src/assets/images/hero_cafe_interior_1798271108309.jpg';
export const ESPRESSO_IMAGE = '/src/assets/images/gallery_espresso_bar_1798271108215.jpg';
export const PIZZA_IMAGE = '/src/assets/images/gallery_woodfired_pizza_1798271108252.jpg';
export const DESSERT_IMAGE = '/src/assets/images/gallery_desserts_biscoff_1798271109028.jpg';
export const EVENING_IMAGE = '/src/assets/images/gallery_cozy_evening_1798271109531.jpg';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee & Shakes' },
  { id: 'mains', label: 'Pizza & Pasta' },
  { id: 'desserts', label: 'Desserts' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'hazelnut-cold-brew',
    name: 'Hazelnut Cold Brew',
    category: 'coffee',
    categoryLabel: 'Coffee & Shakes',
    price: 180,
    description: '18-hour steeped arabica coffee topped with roasted hazelnut foam.',
    image: ESPRESSO_IMAGE,
  },
  {
    id: 'farmhouse-wood-fired-pizza',
    name: 'Farmhouse Wood-Fired Pizza',
    category: 'mains',
    categoryLabel: 'Pizza & Pasta',
    price: 340,
    description: 'Hand-stretched sourdough crust, fresh mozzarella, olives & bell peppers.',
    image: PIZZA_IMAGE,
  },
  {
    id: 'creamy-pesto-penne',
    name: 'Creamy Pesto Penne',
    category: 'mains',
    categoryLabel: 'Pizza & Pasta',
    price: 290,
    description: 'Fresh basil pesto, parmesan cream sauce served with garlic focaccia.',
    image: PIZZA_IMAGE,
  },
  {
    id: 'belgian-dark-chocolate-shake',
    name: 'Belgian Dark Chocolate Shake',
    category: 'coffee',
    categoryLabel: 'Coffee & Shakes',
    price: 210,
    description: 'Rich dark ganache blended with chilled milk and cocoa nibs.',
    image: ESPRESSO_IMAGE,
  },
  {
    id: 'biscoff-cheesecake',
    name: 'Biscoff Cheesecake',
    category: 'desserts',
    categoryLabel: 'Desserts',
    price: 240,
    description: 'Velvety baked cheesecake layered with caramelized Lotus Biscoff spread.',
    image: DESSERT_IMAGE,
  },
  {
    id: 'sizzling-walnut-brownie',
    name: 'Sizzling Walnut Brownie',
    category: 'desserts',
    categoryLabel: 'Desserts',
    price: 220,
    description: 'Warm fudgy brownie topped with vanilla bean ice cream & hot fudge.',
    image: DESSERT_IMAGE,
  },
];

export const GALLERY_CATEGORIES: { id: GalleryItem['category'] | 'all'; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'interior', label: 'Interior' },
  { id: 'coffee', label: 'Coffee Bar' },
  { id: 'kitchen', label: 'Wood-Fired Kitchen' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'evenings', label: 'Celebrations' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-dining-hall',
    title: 'Warm Walnut Dining Room',
    caption: 'Plush banquettes, brass pendant lights, and our glowing brick pizza oven in the heart of Centre Point.',
    category: 'interior',
    categoryLabel: 'Interior',
    image: HERO_IMAGE,
    alt: 'Warm inviting interior of Cherie 108 Café & Kitchen with ambient pendant lights and wood-fired oven',
  },
  {
    id: 'espresso-counter',
    title: 'Morning Brews at the Bar',
    caption: '18-hour cold brews finished with roasted hazelnut foam alongside bright espresso tonics.',
    category: 'coffee',
    categoryLabel: 'Coffee Bar',
    image: ESPRESSO_IMAGE,
    alt: 'Hazelnut cold brew and espresso tonic on a warm marble and wood coffee counter',
  },
  {
    id: 'oven-table-spread',
    title: 'Straight from the Wood Fire',
    caption: 'Blistered sourdough crusts, house-made basil pesto penne, and warm rosemary focaccia meant for sharing.',
    category: 'kitchen',
    categoryLabel: 'Wood-Fired Kitchen',
    image: PIZZA_IMAGE,
    alt: 'Farmhouse wood-fired sourdough pizza served with creamy pesto penne and garlic focaccia',
  },
  {
    id: 'sweet-finish',
    title: 'Late-Afternoon Desserts',
    caption: 'Caramelized Biscoff cheesecake and warm fudgy walnut brownie paired with vanilla bean ice cream.',
    category: 'desserts',
    categoryLabel: 'Desserts',
    image: DESSERT_IMAGE,
    alt: 'Baked Biscoff cheesecake slice and sizzling walnut brownie on matte stoneware plates',
  },
  {
    id: 'evening-celebration-nook',
    title: 'Candlelit Birthday Banquette',
    caption: 'Reserved corner tables dressed with soft fairy lights, brass tapers, and seasonal florals for special evenings.',
    category: 'evenings',
    categoryLabel: 'Celebrations',
    image: EVENING_IMAGE,
    alt: 'Intimate evening cafe table set with fairy lights, taper candles, and flowers for a celebration',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'cozy-birthday',
    name: 'Cozy Birthday Corner',
    guestRange: '6 – 12 guests',
    pricePerGuest: 650,
    summary: 'Decorated corner banquette with warm fairy lights, dedicated server, and a sharing menu.',
    includes: [
      'Candlelight & minimalist floral table styling',
      '2 Wood-fired pizzas & 2 pasta platters for the table',
      'Choice of cold brew, dark chocolate shake, or cooler per guest',
      'Complimentary brownie platter with birthday sparkler',
    ],
    image: EVENING_IMAGE,
  },
  {
    id: 'private-gathering',
    name: 'Private Evening Gathering',
    guestRange: '12 – 24 guests',
    pricePerGuest: 850,
    summary: 'A curated semi-private dining zone suited for farewells, anniversaries, and family dinners.',
    includes: [
      'Reserved lounge & long walnut dining table',
      'Custom welcome drink & starter spread',
      'Full wood-fired pizza, pasta, and dessert buffet course',
      'Custom playlist control & table signage',
    ],
    image: HERO_IMAGE,
  },
  {
    id: 'acoustic-coffee-social',
    name: 'Coffee & Acoustic Social',
    guestRange: '15 – 30 guests',
    pricePerGuest: 550,
    summary: 'Ideal for club meetups, book launches, and creative evenings anchored around specialty coffee.',
    includes: [
      'Dedicated brew station featuring Hazelnut Cold Brew',
      'Assorted focaccia, pizzas & bite-sized Biscoff cheesecake',
      'Warm ambient lighting & flexible seating layout',
      'Direct WhatsApp coordinator for smooth setup',
    ],
    image: ESPRESSO_IMAGE,
  },
];

export const ORDER_STATUS_STEPS = [
  {
    title: 'Order Confirmed',
    description: 'Your request is logged with the Cherie 108 counter team.',
  },
  {
    title: 'Preparing in Kitchen',
    description: 'Baristas and wood-fired chefs are crafting your dishes fresh.',
  },
  {
    title: 'Ready for Pickup / Dispatch',
    description: 'Packed warm in eco-friendly boxes or plated for your table.',
  },
  {
    title: 'Completed',
    description: 'Enjoy your Cherie 108 favorites. We hope to see you soon.',
  },
];

export const SAMPLE_ORDER: TrackedOrder = {
  id: 'CH-1084',
  customerName: 'Aarav Sharma',
  mode: 'delivery',
  tableOrAddress: 'Marris Road, Near Centre Point, Aligarh',
  items: [
    { name: 'Farmhouse Wood-Fired Pizza', price: 340, quantity: 1 },
    { name: 'Hazelnut Cold Brew', price: 180, quantity: 2 },
    { name: 'Biscoff Cheesecake', price: 240, quantity: 1 },
  ],
  total: 940,
  statusStep: 1,
  createdAt: 'Today, 7:45 PM',
  whatsappUrl: buildWhatsAppUrl(
    'Hi Cherie 108! Checking status for Order #CH-1084 (Farmhouse Wood-Fired Pizza x1, Hazelnut Cold Brew x2, Biscoff Cheesecake x1).'
  ),
};
