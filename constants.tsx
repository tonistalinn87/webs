
import React from 'react';
import { Product, Page } from './types';

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 40V28C12 21.3726 17.3726 16 24 16C30.6274 16 36 21.3726 36 28V40"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 40L10 42"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M36 40L38 42"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="26" r="2" fill="currentColor" />
    <circle cx="28" cy="26" r="2" fill="currentColor" />
  </svg>
);


export const NAV_LINKS: { name: string; page: Page }[] = [
    { name: 'Catalog', page: 'catalog' },
    { name: 'Drops', page: 'drops' },
    { name: 'Lookbook', page: 'lookbook' },
    { name: 'About', page: 'about' },
    { name: 'Support', page: 'support' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod_01',
    slug: 'classic-ghost-hoodie',
    title: 'Classic Ghost',
    subtitle: 'The Original Heavyweight',
    description: 'Our iconic 320 GSM heavyweight hoodie. Crafted from 100% pre-shrunk cotton fleece, featuring a double-stitched construction for ultimate durability. Made in India with passion.',
    images: ['https://picsum.photos/seed/hoodie1a/800/1000', 'https://picsum.photos/seed/hoodie1b/800/1000', 'https://picsum.photos/seed/hoodie1c/800/1000'],
    price: 3499,
    colors: [
      { name: 'Black', hex: '#0A0A0B' },
      { name: 'Bone', hex: '#F5F7FA' },
      { name: 'Graphite', hex: '#141418' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    sku: 'HG-CLS-BLK',
    badges: ['NEW'],
    rating: 4.9,
    reviewsCount: 128,
    inventory: 50,
  },
  {
    id: 'prod_02',
    slug: 'phantom-tech-hoodie',
    title: 'Phantom Tech',
    subtitle: 'Lightweight Performance',
    description: 'A technical blend for active days. Water-resistant fabric with four-way stretch. Features hidden zip pockets and an ergonomic fit.',
    images: ['https://picsum.photos/seed/hoodie2a/800/1000', 'https://picsum.photos/seed/hoodie2b/800/1000'],
    price: 4999,
    colors: [{ name: 'Graphite', hex: '#141418' }],
    sizes: ['S', 'M', 'L', 'XL'],
    sku: 'HG-PHT-GRP',
    badges: ['LIMITED'],
    rating: 4.7,
    reviewsCount: 45,
    inventory: 20,
  },
  {
    id: 'prod_03',
    slug: 'night-shift-hoodie',
    title: 'Night Shift',
    subtitle: 'Reflective Details',
    description: 'Stay seen. The Night Shift hoodie incorporates subtle, high-visibility reflective detailing on the cuffs and back. Perfect for late-night city walks.',
    images: ['https://picsum.photos/seed/hoodie3a/800/1000', 'https://picsum.photos/seed/hoodie3b/800/1000', 'https://picsum.photos/seed/hoodie3c/800/1000', 'https://picsum.photos/seed/hoodie3d/800/1000'],
    price: 3999,
    colors: [{ name: 'Black', hex: '#0A0A0B' }],
    sizes: ['M', 'L', 'XL', 'XXL'],
    sku: 'HG-NTS-BLK',
    badges: [],
    rating: 4.8,
    reviewsCount: 89,
    inventory: 4,
  },
  {
    id: 'prod_04',
    slug: 'ether-zip-hoodie',
    title: 'Ether Zip',
    subtitle: 'Full-Zip Versatility',
    description: 'The classic hoodie, reimagined with a smooth, premium zipper. Same heavyweight comfort, now with more ways to wear it.',
    images: ['https://picsum.photos/seed/hoodie4a/800/1000', 'https://picsum.photos/seed/hoodie4b/800/1000'],
    price: 4299,
    salePrice: 3899,
    colors: [
        { name: 'Graphite', hex: '#141418' },
        { name: 'Bone', hex: '#F5F7FA' },
    ],
    sizes: ['S', 'M', 'L'],
    sku: 'HG-EZP-GRP',
    badges: [],
    rating: 4.6,
    reviewsCount: 52,
    inventory: 15,
  },
  {
    id: 'prod_05',
    slug: 'wisp-oversize-hoodie',
    title: 'Wisp Oversize',
    subtitle: 'Relaxed & Boxy Fit',
    description: 'Engineered for comfort. This hoodie features a dropped shoulder, boxy cut, and a voluminous hood for a modern, relaxed silhouette.',
    images: ['https://picsum.photos/seed/hoodie5a/800/1000', 'https://picsum.photos/seed/hoodie5b/800/1000', 'https://picsum.photos/seed/hoodie5c/800/1000'],
    price: 3899,
    colors: [{ name: 'Bone', hex: '#F5F7FA' }],
    sizes: ['XS', 'S', 'M', 'L'],
    sku: 'HG-WSP-BNE',
    badges: [],
    rating: 4.9,
    reviewsCount: 99,
    inventory: 30,
  },
  {
    id: 'prod_06',
    slug: 'glow-stitch-hoodie',
    title: 'Glow Stitch',
    subtitle: 'Limited Drop',
    description: 'A collector\'s piece. Featuring our signature Ghost Glow thread for the embroidery and cuff details. Extremely limited quantities.',
    images: ['https://picsum.photos/seed/hoodie6a/800/1000'],
    price: 5999,
    colors: [{ name: 'Black', hex: '#0A0A0B' }],
    sizes: ['S', 'M', 'L'],
    sku: 'HG-GLW-BLK',
    badges: ['SOLD OUT'],
    rating: 5.0,
    reviewsCount: 21,
    inventory: 0,
  },
];

// Dynamically assign badges based on inventory
PRODUCTS.forEach(p => {
    if (p.inventory === 0 && !p.badges.includes('SOLD OUT')) {
        p.badges.push('SOLD OUT');
    } else if (p.inventory > 0 && p.inventory < 5 && !p.badges.includes('LOW STOCK')) {
        p.badges.push('LOW STOCK');
    }
});
