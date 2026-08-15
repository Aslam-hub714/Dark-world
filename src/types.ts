export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Running' | 'Lifestyle' | 'Basketball' | 'Training' | 'Skateboarding' | 'New Arrivals';
  gender: 'Men' | 'Women' | 'Kids' | 'Unisex';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  tag?: 'NEW' | 'BEST SELLER' | 'SALE' | null;
  tagColor?: string;
  image: string;
  hoverImage?: string;
  description: string;
  colors: string[];
  sizes: number[];
  isFeatured?: boolean;
  isTrending?: boolean;
  sku: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  tagline?: string;
  itemCount: number;
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface BrandItem {
  name: string;
  slug: string;
  logo: string;
}
