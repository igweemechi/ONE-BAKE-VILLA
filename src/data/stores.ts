import { IMAGES, type ProductReview } from './catalog';

export interface StoreOutlet {
  id: string;
  name: string;
  region: 'Queensland, Australia';
  address: string;
  phone: string;
  hours: string;
  isFlagship?: boolean;
  pickupReady: string;
  coordinates: { lat: number; lng: number };
}

export const STORE_ADDRESS = 'Everleigh Estate Greenbank, Australia';

export const STORE_OUTLETS: StoreOutlet[] = [
  {
    id: 'everleigh-greenbank',
    name: 'OneBakeVilla Studio',
    region: 'Queensland, Australia',
    address: 'Everleigh Estate Greenbank, Australia',
    phone: '+61-430-401-154',
    hours: 'Mon–Sat: 9:30 AM – 3:00 PM',
    isFlagship: true,
    pickupReady: 'Same-day cake',
    coordinates: { lat: -27.7388, lng: 152.9888 },
  },
];

export const INITIAL_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1',
    author: 'Alimat Olanrewaju',
    location: 'Greenbank, QLD',
    rating: 5,
    date: 'December 2026',
    comment: 'Good and tasty — OneBakeVilla team are doing well. The marble cake stayed moist two days after the party.',
    productHandle: 'marble-cake',
  },
  {
    id: 'rev-2',
    author: 'Miracle Adedoyin',
    location: 'Everleigh Estate, Greenbank',
    rating: 5,
    date: 'December 2026',
    comment: 'It has been an amazing experience. I love the fast WhatsApp response, neat inscription, and attention to details.',
    productHandle: 'onebakevilla-premium',
  },
  {
    id: 'rev-3',
    author: 'Oredipe Damilare',
    location: 'Springfield Lakes, QLD',
    rating: 5,
    date: 'November 2026',
    comment: 'Great delivery every single time! They always come through within the promised slot—already booked next month too.',
    productHandle: 'onebakevilla-classic',
  },
  {
    id: 'rev-4',
    author: 'Timothy Aderogba',
    location: 'Park Ridge, QLD',
    rating: 5,
    date: 'November 2026',
    comment: 'Their cakes are the best available in the area. Delivered chilled and intact right before our anniversary dinner.',
    productHandle: 'double-delight-high',
  },
  {
    id: 'rev-5',
    author: 'Timmy Balogun',
    location: 'Logan Reserve, QLD',
    rating: 5,
    date: 'October 2026',
    comment: 'Ordered Chocolate Magic at noon and had it on our table by 3 PM. The ganache was rich without being overly sweet.',
    productHandle: 'chocolate-magic',
  },
  {
    id: 'rev-6',
    author: 'Chidinma Okafor',
    location: 'Brisbane South, QLD',
    rating: 4,
    date: 'October 2026',
    comment: 'Picked up two boxes of Signature Cupcakes and Banana Loaves from Everleigh Estate. Fresh out of the oven and well packaged.',
    productHandle: 'banana-loaves',
  },
];

export interface FaqItem {
  id: string;
  category:
    | 'Cake Flavours'
    | 'Custom Orders'
    | 'Delivery'
    | 'Pickup'
    | 'Payments'
    | 'Cancellations'
    | 'Advance Bookings'
    | 'Promotions';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Custom Orders',
    question: 'Do you offer same-day cake orders?',
    answer:
      'Yes! We offer same-day cake orders for customers who need a cake at short notice. Simply browse our available same-day cakes on the website, select your preferred cake and place your order before 12 noon. Your cake will be prepared and ready for collection within approximately 3–4 hours.',
  },
  {
    id: 'faq-2',
    category: 'Custom Orders',
    question: 'What is the cut-off time for same-day cake orders?',
    answer:
      'All same-day orders must be placed before 12 noon. Orders placed after 12 noon will automatically be scheduled for the following day.',
  },
  {
    id: 'faq-3',
    category: 'Custom Orders',
    question: 'How long does it take to prepare a same-day cake?',
    answer:
      'Please allow approximately 3–4 hours from the time your order is placed for preparation. All same-day orders must be ready within our operating hours of 9:30 am to 3:00 pm.',
  },
  {
    id: 'faq-4',
    category: 'Custom Orders',
    question: 'Can I order a cake today for collection tomorrow',
    answer:
      'Absolutely! You can place an order for next-day collection at any time, subject to availability. Your cake will be prepared and ready for collection the following day between 9:30 am and 3:00 pm.',
  },
  {
    id: 'faq-5',
    category: 'Cake Flavours',
    question: 'What cake flavours are available for same-day orders',
    answer:
      'We currently offer four selected cake flavours for same-day orders. You can browse the available flavours, cake designs and sizes directly on our website.',
  },
  {
    id: 'faq-6',
    category: 'Cake Flavours',
    question: 'What cake flavours are available for next-day orders?',
    answer:
      'Our next-day cake collection offers up to 10 cake flavours, giving you more variety to choose from. All available flavours and cake options are displayed on our website.',
  },
  {
    id: 'faq-7',
    category: 'Advance Bookings',
    question: 'Do you accept custom cake orders?',
    answer:
      'Yes! We still welcome custom cake orders for birthdays, celebrations and other special occasions. However, all custom-designed cakes require a minimum of 7 days’ notice to allow sufficient time for planning and preparation. For ready-to-order cakes, please browse our same-day and next-day collections on the website.',
  },
  {
    id: 'faq-8',
    category: 'Advance Bookings',
    question: 'Can I request a cake design or flavour that is not listed on your website?',
    answer:
      'Our ready-to-order cakes are limited to the flavours, designs and options displayed on our website. If you have a specific design in mind that is not listed, you may enquire about a custom cake. Please note that custom cake orders require a minimum of 7 days’ notice.',
  },
  {
    id: 'faq-9',
    category: 'Delivery',
    question: 'Do you offer cake delivery?',
    answer:
      'Yes! We offer cake delivery at an additional cost. Delivery fees are calculated based on the distance between our studio and your delivery address. We currently deliver within a 65 km radius of our studio at Everleigh Estate, Greenbank, Queensland.',
  },
  {
    id: 'faq-10',
    category: 'Delivery',
    question: 'How much does cake delivery cost?',
    answer:
      'Delivery fees vary depending on your location and distance from our studio. Once you provide your delivery address, the applicable delivery fee can be confirmed. Alternatively, you can choose to collect your cake from our studio for $0.',
  },
  {
    id: 'faq-11',
    category: 'Pickup',
    question: 'Where can I collect my cake?',
    answer:
      '$0 cake collection is available from our studio at Everleigh Estate, Greenbank, Queensland. Once your cake is ready, you can collect it within our operating hours of 9:30 am to 3:00 pm.',
  },
  {
    id: 'faq-12',
    category: 'Promotions',
    question: 'What are your operating hours?',
    answer:
      'Our operating and collection hours are between 9:30 am and 3:00 pm. Same-day orders must be placed before 12 noon, while orders placed after the cut-off time will be scheduled for the following day. Thank you for choosing ONE BAKE VILLA. We look forward to making your celebrations a little sweeter!',
  },

];

export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Celebration Guides' | 'Behind the Bakery' | 'Flavour Notes';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  body: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'choosing-the-right-cake-size-for-your-guest-list',
    title: 'How to Choose the Exact Cake Size for Your Guest List',
    category: 'Celebration Guides',
    date: 'December 4, 2026',
    readTime: '4 min read',
    author: 'OneBakeVilla Studio',
    excerpt:
      'From intimate 8-inch dinner cakes to three-tier wedding centrepieces, here is our baker-tested portion guide so nobody misses a slice.',
    image: IMAGES.anniversaryDouble,
    featured: true,
    body: [
      'One of the first questions customers ask our Greenbank studio team is simple: how many people will a Single 10-inch or Double 12-inch cake actually serve? Because celebrations often bring unexpected extra guests, choosing the right pan diameter and tier height makes all the difference.',
      'For intimate family dinners of 6 to 10 guests, a Single 8-inch buttercream cake gives generous celebration slices with little waste. Stepping up to a Single 10-inch serves 12 to 18 guests comfortably—our most popular birthday choice.',
      'Once your guest list crosses 30 people, height becomes your best friend. A Double 10-inch cake delivers two full stacked sponges (40–45 party portions) while maintaining dramatic visual presence on the table without taking up excessive width.',
      'For weddings, milestone 50th birthdays, and corporate launches above 80 guests, we recommend pairing a 2-tier or 3-tier display cake with pre-cut kitchen trays of Double Delight or Red Velvet so service stays fast and elegant.',
    ],
  },
  {
    slug: 'buttercream-vs-fondant-in-humid-weather',
    title: 'Buttercream vs. Fondant: Keeping Your Cake Crisp in Warm Weather',
    category: 'Behind the Bakery',
    date: 'November 19, 2026',
    readTime: '3 min read',
    author: 'Head Pastry Chef, OneBakeVilla',
    excerpt:
      'What happens inside our chilled kitchens and delivery vans to keep satin finishes sharp from studio to doorstep.',
    image: IMAGES.customFondant,
    body: [
      'Warm weather and humidity require deliberate pastry engineering. Whether you prefer whipped buttercream rosettes or sculpted satin fondant, temperature control from oven cooling to doorstep handover determines how clean your cake looks when photos start.',
      'Buttercream cakes offer melt-in-the-mouth richness and lighter sweetness. We whip ours with high-melting-point cultured butter blends and chill every crumb-coated tier before final pleating.',
      'Fondant shines when you need architectural edges, hand-sculpted bows, or outdoor reception durability. Underneath our rolled marshmallow fondant sits a thin chocolate ganache shield that locks moisture inside the sponge while keeping the exterior firm.',
    ],
  },
  {
    slug: 'inside-our-red-velvet-and-chocolate-magic-pairing',
    title: 'Why Double Delight & OneBakeVilla Mix Remain Our #1 Requested Flavours',
    category: 'Flavour Notes',
    date: 'November 2, 2026',
    readTime: '3 min read',
    author: 'OneBakeVilla Editorial',
    excerpt:
      'Balancing buttermilk cocoa tang, Madagascan vanilla, and 70% dark chocolate ganache for guests of every age.',
    image: IMAGES.dessertChocolateVelvet,
    body: [
      'Every celebration table has two camps: guests who swear by fluffy vanilla sponge and guests who reach straight for dark chocolate. That simple truth inspired our Double Delight and OneBakeVilla Mix combinations.',
      'In OneBakeVilla Mix, we pair crimson buttermilk red velvet with rich espresso-kissed chocolate fudge sponge, separated by whipped cream cheese frosting and finished under glossy dark ganache rosettes.',
      'The result cuts cleanly, photographs vividly, and keeps sweetness balanced so guests finish every forkful.',
    ],
  },
  {
    slug: 'same-day-cake-gifting-etiquette',
    title: 'Last-Minute Celebration? Our Same-Day Cake Gifting Checklist',
    category: 'Celebration Guides',
    date: 'October 14, 2026',
    readTime: '3 min read',
    author: 'OneBakeVilla Concierge',
    excerpt:
      'How to send a personalised buttercream cake, sparkler kit, and handwritten note in under four hours.',
    image: IMAGES.treatsLoafCupcakes,
    body: [
      'Forgotten anniversaries and surprise office promotions happen to the best of us. Because our bakeries stock freshly baked sponges every morning, same-day delivery never feels rushed.',
      'Place your order before 3:00 PM for ready-today birthday cakes, milestone cakes, cupcakes, or banana loaves, include the recipient phone number and custom inscription, and add our acrylic topper kit for instant celebration impact.',
    ],
  },
];
