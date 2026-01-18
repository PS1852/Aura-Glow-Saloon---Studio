export interface Service {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  iconName: string; // Using string for icon mapping to keep data serializable
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g., "Regular Customer", "Bride"
  content: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}