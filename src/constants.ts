import { Destination, Package, BlogPost } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Santorini',
    country: 'Greece',
    continent: 'Europe',
    description: 'Breathtaking sunsets and iconic blue-domed churches overlooking the Aegean Sea.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1200',
    price: 1200,
    rating: 4.9,
    type: 'Luxury'
  },
  {
    id: '2',
    name: 'Kyoto',
    country: 'Japan',
    continent: 'Asia',
    description: 'Ancient temples, traditional tea houses, and stunning cherry blossom gardens.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    price: 1500,
    rating: 4.8,
    type: 'Cultural'
  },
  {
    id: '3',
    name: 'Amalfi Coast',
    country: 'Italy',
    continent: 'Europe',
    description: 'Dramatic cliffs, colorful villages, and crystal-clear Mediterranean waters.',
    image: 'https://images.unsplash.com/photo-1633321088355-d0f81134ca3b?auto=format&fit=crop&q=80&w=1200',
    price: 1800,
    rating: 4.9,
    type: 'Luxury'
  },
  {
    id: '4',
    name: 'Bali',
    country: 'Indonesia',
    continent: 'Asia',
    description: 'Tropical paradise with lush jungles, spiritual retreats, and pristine beaches.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200',
    price: 800,
    rating: 4.7,
    type: 'Relaxation'
  },
  {
    id: '5',
    name: 'Machu Picchu',
    country: 'Peru',
    continent: 'Americas',
    description: 'The lost city of the Incas, set high in the Andes Mountains.',
    image: 'https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?auto=format&fit=crop&q=80&w=1200',
    price: 1300,
    rating: 4.9,
    type: 'Adventure'
  },
  {
    id: '6',
    name: 'Reykjavik',
    country: 'Iceland',
    continent: 'Europe',
    description: 'Otherworldly landscapes, northern lights, and geothermal wonders.',
    image: 'https://images.unsplash.com/photo-1520637102912-2df6bb2aec6d?auto=format&fit=crop&q=80&w=1200',
    price: 1100,
    rating: 4.8,
    type: 'Adventure'
  }
];

export const PACKAGES: Package[] = [
  {
    id: 'p1',
    destinationId: '1',
    title: 'Aegean Luxury Escape',
    duration: '7 Days / 6 Nights',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Private Yacht Cruise', 'Wine Tasting Tour', 'Sunset Dinner in Oia'],
    itinerary: [
      { day: 1, title: 'Arrival', description: 'Welcome to Santorini. Private transfer to your luxury villa.' },
      { day: 2, title: 'Oia Exploration', description: 'Explore the charming streets of Oia and enjoy a sunset dinner.' },
      { day: 3, title: 'Volcano & Hot Springs', description: 'Private boat tour to the caldera and volcanic springs.' }
    ]
  },
  {
    id: 'p2',
    destinationId: '2',
    title: 'Zen Heritage Journey',
    duration: '10 Days / 9 Nights',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1200',
    highlights: ['Tea Ceremony', 'Arashiyama Bamboo Grove', 'Gion District Walk'],
    itinerary: [
      { day: 1, title: 'Kyoto Arrival', description: 'Check-in to a traditional Ryokan.' },
      { day: 2, title: 'Temple Trail', description: 'Visit Kinkaku-ji and Ginkaku-ji.' }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: '10 Hidden Gems in the Amalfi Coast',
    excerpt: 'Beyond Positano and Amalfi, discover the secret spots that locals love.',
    date: 'March 15, 2024',
    author: 'Elena Rossi',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800',
    category: 'Travel Tips'
  },
  {
    id: 'b2',
    title: 'How to Travel Japan on a Budget',
    excerpt: 'Experience the magic of Japan without breaking the bank.',
    date: 'March 10, 2024',
    author: 'Kenji Tanaka',
    image: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=800',
    category: 'Budget Travel'
  }
];
