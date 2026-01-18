import { Service, Testimonial, GalleryItem, Feature } from './types';

// Using Unsplash images for a realistic look
export const SERVICES: Service[] = [
  {
    id: 'haircut',
    title: 'Precision Haircuts',
    description: 'Expert cuts tailored to your face shape and lifestyle by our master stylists.',
    priceRange: '₹800 - ₹2500',
    iconName: 'Scissors',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'styling',
    title: 'Hair Styling & Color',
    description: 'From balayage to keratin treatments, we bring vibrancy to your locks.',
    priceRange: '₹2000 - ₹8000',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'facial',
    title: 'Rejuvenating Facials',
    description: 'Deep cleansing and hydration using premium organic products for a radiant glow.',
    priceRange: '₹1500 - ₹5000',
    iconName: 'Flower',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'makeup',
    title: 'Bridal & Party Makeup',
    description: 'Look your absolute best for your special day with our HD and Airbrush makeup.',
    priceRange: '₹3000 - ₹15000',
    iconName: 'Palette',
    image: 'https://images.unsplash.com/photo-1487412947132-26625671d145?q=80&w=800&auto=format&fit=crop'
  },
];

export const FEATURES: Feature[] = [
  {
    id: 'hygiene',
    title: 'Impeccable Hygiene',
    description: 'We adhere to the strictest sanitization protocols. Every tool is sterilized, and safety is our priority.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'experts',
    title: 'Expert Stylists',
    description: 'Our team consists of certified professionals with years of experience in high-fashion styling.',
    iconName: 'UserCheck'
  },
  {
    id: 'products',
    title: 'Premium Products',
    description: 'We only use top-tier global brands like L\'Oréal Professional, MAC, and Kerastase.',
    iconName: 'Star'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Sharma',
    role: 'Regular Client',
    content: 'Aura Glow is hands down the best salon in Pune. The ambiance is so calming, and their facials are magic!',
    rating: 5
  },
  {
    id: 't2',
    name: 'Anjali Desai',
    role: 'Bride',
    content: 'They made me look like a dream on my wedding day. The makeup was natural yet glamorous. Highly recommend!',
    rating: 5
  },
  {
    id: 't3',
    name: 'Rohan Mehta',
    role: 'Grooming Services',
    content: 'Great haircut and beard trim. Professional staff who actually listen to what you want.',
    rating: 4
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop',
    alt: 'Salon Interior',
    category: 'Interior'
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    alt: 'Manicure',
    category: 'Nails'
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1595476103518-3c8ad039f0a2?q=80&w=800&auto=format&fit=crop',
    alt: 'Hair Styling',
    category: 'Hair'
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop',
    alt: 'Spa Essentials',
    category: 'Spa'
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=800&auto=format&fit=crop',
    alt: 'Stylist at work',
    category: 'Hair'
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1596472537359-21d962369601?q=80&w=800&auto=format&fit=crop',
    alt: 'Facial Treatment',
    category: 'Skin'
  }
];

export const CONTACT_INFO = {
  address: "Shop 12, Emerald Plaza, MG Road, Pune, Maharashtra 411001",
  phone: "+91 98765 43210",
  email: "hello@auraglowstudio.in",
  whatsapp: "+919876543210",
  hours: {
    weekdays: "10:00 AM - 08:00 PM",
    weekends: "09:00 AM - 09:00 PM"
  }
};