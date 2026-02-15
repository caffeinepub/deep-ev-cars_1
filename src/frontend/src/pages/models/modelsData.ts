export interface EVModel {
  id: string;
  name: string;
  tagline: string;
  image: string;
  range: number;
  speed: number;
  battery: number;
  price: string;
  features: string[];
  description: string;
}

export const modelsData: EVModel[] = [
  {
    id: 'model-s1',
    name: 'Deep S1',
    tagline: 'Performance Redefined',
    image: '/assets/generated/ev-model-1.dim_1200x800.png',
    range: 520,
    speed: 200,
    battery: 100,
    price: '$79,990',
    features: [
      'Dual Motor All-Wheel Drive',
      'Autopilot Included',
      'Premium Interior',
      'Glass Roof',
      '0-60 mph in 2.9s',
    ],
    description:
      'The Deep S1 combines breathtaking performance with exceptional range. Experience the thrill of instant acceleration while enjoying the peace of mind that comes with our advanced safety features.',
  },
  {
    id: 'model-x2',
    name: 'Deep X2',
    tagline: 'Luxury Meets Efficiency',
    image: '/assets/generated/ev-model-2.dim_1200x800.png',
    range: 480,
    speed: 180,
    battery: 95,
    price: '$89,990',
    features: [
      'Tri-Motor Setup',
      'Falcon Wing Doors',
      'Spacious 7-Seater',
      'Advanced Air Suspension',
      'Bioweapon Defense Mode',
    ],
    description:
      'The Deep X2 is the ultimate family SUV with uncompromising luxury and space. Featuring our signature falcon wing doors and seating for seven, it is perfect for any adventure.',
  },
  {
    id: 'model-r3',
    name: 'Deep R3',
    tagline: 'Everyday Excellence',
    image: '/assets/generated/ev-model-3.dim_1200x800.png',
    range: 450,
    speed: 160,
    battery: 85,
    price: '$59,990',
    features: [
      'Single Motor RWD',
      'Minimalist Design',
      'Smart Connectivity',
      'Enhanced Autopilot Ready',
      'Best Value',
    ],
    description:
      'The Deep R3 makes electric driving accessible without compromise. With impressive range, cutting-edge technology, and our signature design, it is the perfect daily driver.',
  },
];
