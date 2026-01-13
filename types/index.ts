import { Models } from 'react-native-appwrite';

// ==================== User Types ====================
export interface User {
  $id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  address?: string;
}

// ==================== Menu Types ====================
export interface Category extends Models.Document {
  name: string;
}

export interface MenuItem extends Models.Document {
  name: string;
  price: number;
  image_url: string;
  description: string;
  calories: number;
  protein: number;
  rating: number;
  category: string | Category; // Can be string (from API) or Category object (dummy data)
}

export interface Customization extends Models.Document {
  name: string;
  price: number;
  image_url: string;
  type: 'topping' | 'side';
}

// ==================== Cart Types ====================
export interface CartCustomization {
  id: string;
  name: string;
  price: number;
}

export interface CartItemType {
  id: string;
  name: string;
  price: number;
  image_url: string;
  quantity: number;
  category?: string; // Category for promo validation
  customizations?: CartCustomization[];
}

// ==================== UI Types ====================
export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  discount: string;
  bgColor: string;
  image: any;
  filterCategory?: string; // Category to filter when clicked
  promoCode?: string; // Promo code to apply
}
