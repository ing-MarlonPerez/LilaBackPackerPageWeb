export interface Route {
  id: string;
  title: string;
  image: string;
  originalPrice?: number;
  price: number;
  difficulty: 'Fácil' | 'Media' | 'Difícil';
  duration: string;
  badge: 'Low Cost' | 'Popular' | 'Épico';
  badgeColorClass: string;
  description: string;
  itinerary: ItineraryDay[];
  tips: string[];
  equipmentNeeded: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating?: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  image: string;
  pricePerDay: number;
  category: string;
}

export type Difficulty = 'Todas' | 'Fácil' | 'Media' | 'Difícil';

export type SortOption = 'recommended' | 'priceAsc' | 'durationDesc';
