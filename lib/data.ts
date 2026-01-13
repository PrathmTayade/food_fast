import { MenuItem, Category } from '@/type';

// Dummy categories - using type assertion to avoid requiring all Appwrite fields
export const dummyCategories = [
  {
    $id: 'cat_1',
    name: 'Burgers',
  },
  {
    $id: 'cat_2',
    name: 'Pizzas',
  },
  {
    $id: 'cat_3',
    name: 'Sides',
  },
  {
    $id: 'cat_4',
    name: 'Salads',
  },
] as Category[];

// Dummy menu items with network images
export const dummyMenu = [
  {
    $id: 'menu_1',
    name: 'Classic Burger',
    price: 8.99,
    image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    description:
      'Juicy beef patty with fresh lettuce, tomatoes, and our special sauce on a toasted sesame bun.',
    calories: 550,
    protein: 28,
    rating: 4.8,
    category: dummyCategories[0],
  },
  {
    $id: 'menu_2',
    name: 'Double Cheese Burger',
    price: 11.99,
    image_url: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400',
    description: 'Two beef patties stacked with double cheese, pickles, and caramelized onions.',
    calories: 780,
    protein: 45,
    rating: 4.9,
    category: dummyCategories[0],
  },
  {
    $id: 'menu_3',
    name: 'Pepperoni Pizza',
    price: 12.99,
    image_url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    description: 'Classic pepperoni pizza with mozzarella cheese and our signature tomato sauce.',
    calories: 680,
    protein: 24,
    rating: 4.7,
    category: dummyCategories[1],
  },
  {
    $id: 'menu_4',
    name: 'Margherita Pizza',
    price: 10.99,
    image_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    description: 'Fresh basil, mozzarella, and tomatoes on a crispy thin crust.',
    calories: 520,
    protein: 18,
    rating: 4.6,
    category: dummyCategories[1],
  },
  {
    $id: 'menu_5',
    name: 'Crispy Fries',
    price: 3.99,
    image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
    description: 'Golden crispy fries seasoned with our special blend of spices.',
    calories: 320,
    protein: 4,
    rating: 4.5,
    category: dummyCategories[2],
  },
  {
    $id: 'menu_6',
    name: 'Onion Rings',
    price: 4.99,
    image_url: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400',
    description: 'Thick-cut onion rings with a crunchy golden batter.',
    calories: 380,
    protein: 5,
    rating: 4.4,
    category: dummyCategories[2],
  },
  {
    $id: 'menu_7',
    name: 'Caesar Salad',
    price: 7.99,
    image_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    description: 'Crisp romaine lettuce with parmesan, croutons, and Caesar dressing.',
    calories: 280,
    protein: 12,
    rating: 4.3,
    category: dummyCategories[3],
  },
  {
    $id: 'menu_8',
    name: 'BBQ Bacon Burger',
    price: 13.99,
    image_url: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400',
    description: 'Smoky BBQ sauce, crispy bacon, and cheddar cheese on a premium beef patty.',
    calories: 720,
    protein: 38,
    rating: 4.9,
    category: dummyCategories[0],
  },
] as MenuItem[];
