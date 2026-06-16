export interface Product {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  images: string[];
  category: string;
  recipients: string[];
  rating: number;
  reviewsCount: number;
  badge?: string;
  metalOptions?: string[];
  boxOptions?: string[];
  handcrafted: boolean;
  cardText?: string;
  shippingUsa: string;
}

export interface CartItem {
  id: string; // Combined product ID + metal + box choice
  product: Product;
  quantity: number;
  selectedMetal: string;
  selectedBox: string;
  priceAtAddition: number;
}

export interface UserReview {
  id: string;
  name: string;
  rating: number;
  date: string;
  reviewTitle: string;
  comment: string;
  verified: boolean;
  relationship?: string;
}

export type ActivePage = 'HOME' | 'ALL_PRODUCTS' | 'SHOP_BY_RECIPIENT' | 'ACCESSORIES' | 'ABOUT_US' | 'PRODUCT_DETAIL' | 'CART' | 'LOGIN' | 'SIGNUP' | 'ORDER_SUCCESS';

export interface FilterState {
  search: string;
  category: string;
  recipient: string;
  priceRange: [number, number];
  sort: 'bestselling' | 'low-to-high' | 'high-to-low' | 'top-rated';
}
