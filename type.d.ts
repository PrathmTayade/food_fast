import { Models } from 'react-native-appwrite';

// User type for Appwrite Auth (not a document)
export interface User {
  $id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  address?: string;
}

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
  category: Category;
}

export interface Customization extends Models.Document {
  name: string;
  price: number;
  image_url: string;
  type: 'topping' | 'side';
}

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
  customizations?: CartCustomization[];
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  discount: string;
  bgColor: string;
  image: any;
}
