export interface Destination {
  id: string;
  name: string;
  country: string;
  continent: 'Europe' | 'Asia' | 'Africa' | 'Americas' | 'Oceania';
  description: string;
  image: string;
  price: number;
  rating: number;
  type: 'Luxury' | 'Adventure' | 'Cultural' | 'Relaxation';
}

export interface Package {
  id: string;
  destinationId: string;
  title: string;
  duration: string;
  price: number;
  image: string;
  itinerary: { day: number; title: string; description: string }[];
  highlights: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
}
