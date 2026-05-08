export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Exterior' | 'Interior' | 'Lighting' | 'Performance';
  badge?: 'NEW' | 'SALE' | 'HOT';
  rating: number;
  reviews: number;
  gradient: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'All-Weather Floor Mats (Set of 4)',
    price: 89.99,
    category: 'Interior',
    badge: 'HOT',
    rating: 4.8,
    reviews: 312,
    gradient: 'linear-gradient(135deg, #1a2a1a 0%, #2d4a2d 100%)',
  },
  {
    id: 2,
    name: 'RGB LED Interior Strip Kit',
    price: 34.99,
    originalPrice: 49.99,
    category: 'Lighting',
    badge: 'SALE',
    rating: 4.6,
    reviews: 188,
    gradient: 'linear-gradient(135deg, #1a0a2e 0%, #3d1a6e 100%)',
  },
  {
    id: 3,
    name: 'Premium Leatherette Seat Covers',
    price: 149.99,
    category: 'Interior',
    badge: 'NEW',
    rating: 4.7,
    reviews: 94,
    gradient: 'linear-gradient(135deg, #1a1208 0%, #3d2c12 100%)',
  },
  {
    id: 4,
    name: 'Chrome Door Trim Kit',
    price: 59.99,
    category: 'Exterior',
    rating: 4.4,
    reviews: 76,
    gradient: 'linear-gradient(135deg, #1a1c22 0%, #3d4155 100%)',
  },
  {
    id: 5,
    name: '4K Dual Dash Cam with GPS',
    price: 129.99,
    originalPrice: 159.99,
    category: 'Interior',
    badge: 'SALE',
    rating: 4.9,
    reviews: 427,
    gradient: 'linear-gradient(135deg, #0a1a2e 0%, #1a3a5e 100%)',
  },
  {
    id: 6,
    name: 'Heavy-Duty Breathable Car Cover',
    price: 74.99,
    category: 'Exterior',
    rating: 4.5,
    reviews: 203,
    gradient: 'linear-gradient(135deg, #0d1a1a 0%, #1a3535 100%)',
  },
  {
    id: 7,
    name: 'Wheel Spacers 25mm (Set of 4)',
    price: 89.99,
    category: 'Performance',
    badge: 'HOT',
    rating: 4.7,
    reviews: 156,
    gradient: 'linear-gradient(135deg, #1a0808 0%, #3d1212 100%)',
  },
  {
    id: 8,
    name: 'Billet Aluminum Shift Knob',
    price: 44.99,
    category: 'Interior',
    rating: 4.6,
    reviews: 89,
    gradient: 'linear-gradient(135deg, #181818 0%, #353535 100%)',
  },
  {
    id: 9,
    name: 'Carbon Fiber Steering Wheel Cover',
    price: 29.99,
    category: 'Interior',
    badge: 'NEW',
    rating: 4.3,
    reviews: 52,
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #2a2a2a 100%)',
  },
  {
    id: 10,
    name: 'Precut Window Tint Film Kit',
    price: 54.99,
    originalPrice: 79.99,
    category: 'Exterior',
    badge: 'SALE',
    rating: 4.5,
    reviews: 171,
    gradient: 'linear-gradient(135deg, #080e18 0%, #1a2840 100%)',
  },
  {
    id: 11,
    name: 'Stainless Steel Exhaust Tip',
    price: 39.99,
    category: 'Performance',
    rating: 4.4,
    reviews: 113,
    gradient: 'linear-gradient(135deg, #141414 0%, #303038 100%)',
  },
  {
    id: 12,
    name: 'Carbon Fiber License Plate Frame',
    price: 19.99,
    category: 'Exterior',
    badge: 'HOT',
    rating: 4.8,
    reviews: 298,
    gradient: 'linear-gradient(135deg, #0a0c10 0%, #1c2030 100%)',
  },
];
