
export type Page = 'home' | 'catalog' | 'drops' | 'lookbook' | 'about' | 'support' | 'pdp';

export type ProductBadge = 'NEW' | 'LIMITED' | 'LOW STOCK' | 'SOLD OUT';

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  price: number;
  salePrice?: number;
  colors: { name: string; hex: string }[];
  sizes: string[];
  sku: string;
  badges: ProductBadge[];
  rating: number;
  reviewsCount: number;
  inventory: number;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
  id: string; // combination of product.id, size, color
}
