/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category, Product } from './types';

export const BRAND = {
  name: 'Sagun Readymade Udhyog',
  location: 'Biratnagar, Nepal',
  tagline: '30+ Years of Manufacturing Excellence',
  colors: {
    warmWhite: '#FDFCFB',
    indigo: '#1E293B',
    charcoal: '#0F172A',
    accent: '#B45309', // Warm amber/cotton accent
  }
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'hosiery-01',
    name: 'Premium Cotton Crew Socks',
    description: 'High-quality combed cotton socks with reinforced heel and toe. Breathable and durable for everyday wear.',
    category: Category.MEN,
    basePrice: 150, // NPR
    image: 'https://images.unsplash.com/photo-1582966298438-6f176669931d?q=80&w=800&auto=format&fit=crop',
    fabric: 'Combed Cotton (85%), Spandex (15%)',
    wholesaleTiers: [
      { minQuantity: 12, unitPrice: 120 },
      { minQuantity: 120, unitPrice: 95 },
      { minQuantity: 1200, unitPrice: 75 }
    ],
    features: ['Reinforced toe', 'Breathable mesh', 'Arch support']
  },
  {
    id: 'hosiery-02',
    name: 'Seamless Bamboo Leggings',
    description: 'Ultra-soft, eco-friendly bamboo leggings designed for comfort and flexibility.',
    category: Category.WOMEN,
    basePrice: 850,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
    fabric: 'Bamboo Rayon (90%), Elastane (10%)',
    wholesaleTiers: [
      { minQuantity: 10, unitPrice: 700 },
      { minQuantity: 50, unitPrice: 600 },
      { minQuantity: 200, unitPrice: 450 }
    ],
    features: ['Moisture wicking', 'Anti-bacterial', '4-way stretch']
  },
  {
    id: 'hosiery-03',
    name: 'Soft Touch Kids Undershirts',
    description: 'Hypoallergenic cotton undershirts for delicate skin. Flatlock seams to prevent irritation.',
    category: Category.KIDS,
    basePrice: 300,
    image: 'https://images.unsplash.com/photo-1519232924555-52873133debc?q=80&w=800&auto=format&fit=crop',
    fabric: 'Organic Cotton (100%)',
    wholesaleTiers: [
      { minQuantity: 24, unitPrice: 240 },
      { minQuantity: 144, unitPrice: 180 },
      { minQuantity: 1000, unitPrice: 140 }
    ],
    features: ['Lead-free dyes', 'Soft tactile feel', 'Durable wash cycle']
  }
];
