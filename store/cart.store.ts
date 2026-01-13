import { create } from 'zustand';
import { CartItemType, CartCustomization } from '@/types';

export interface PromoCode {
  code: string;
  discount: number; // percentage discount
  title: string;
  description: string;
  minOrder?: number; // minimum order amount
  applicableCategories?: string[]; // Only apply to these categories (empty = all)
  maxDiscount?: number; // Maximum discount cap in rupees
}

// Available promo codes with category restrictions
export const PROMO_CODES: Record<string, PromoCode> = {
  BURGER15: { 
    code: 'BURGER15', 
    discount: 15, 
    title: 'Burger Bonanza', 
    description: 'Get 15% OFF on all Burgers',
    minOrder: 200,
    applicableCategories: ['Burgers'],
    maxDiscount: 100,
  },
  PIZZA20: { 
    code: 'PIZZA20', 
    discount: 20, 
    title: 'Pizza Party', 
    description: 'Get 20% OFF on all Pizzas',
    minOrder: 150,
    applicableCategories: ['Pizzas'],
    maxDiscount: 150,
  },
  INDIAN25: { 
    code: 'INDIAN25', 
    discount: 25, 
    title: 'Indian Feast', 
    description: 'Get 25% OFF on Indian cuisine',
    minOrder: 300,
    applicableCategories: ['North Indian', 'South Indian', 'Biryani'],
    maxDiscount: 200,
  },
  FIRST50: { 
    code: 'FIRST50', 
    discount: 50, 
    title: 'First Order', 
    description: 'Get 50% OFF on your first order (all items)',
    minOrder: 100,
    applicableCategories: [], // All categories
    maxDiscount: 150,
  },
  SAVE10: { 
    code: 'SAVE10', 
    discount: 10, 
    title: 'Quick Save', 
    description: 'Get 10% OFF on everything',
    minOrder: 0,
    applicableCategories: [], // All categories
    maxDiscount: 50,
  },
  CHINESE30: { 
    code: 'CHINESE30', 
    discount: 30, 
    title: 'Chinese Feast', 
    description: 'Get 30% OFF on Chinese & Momos',
    minOrder: 200,
    applicableCategories: ['Chinese', 'Momos'],
    maxDiscount: 120,
  },
  STREET15: { 
    code: 'STREET15', 
    discount: 15, 
    title: 'Street Food Special', 
    description: 'Get 15% OFF on Street Food',
    minOrder: 100,
    applicableCategories: ['Street Food', 'Chaat'],
    maxDiscount: 75,
  },
};

interface CartStore {
  items: CartItemType[];
  appliedPromo: PromoCode | null;
  addItem: (item: Omit<CartItemType, 'quantity'>) => void;
  removeItem: (id: string, customizations?: CartCustomization[]) => void;
  increaseQty: (id: string, customizations?: CartCustomization[]) => void;
  decreaseQty: (id: string, customizations?: CartCustomization[]) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  applyPromo: (code: string) => { success: boolean; message: string };
  removePromo: () => void;
  getDiscount: () => number;
  getFinalPrice: () => number;
  getEligibleItems: () => CartItemType[];
  getEligibleTotal: () => number;
  autoApplyBestPromo: () => void;
}

// Helper function to compare customizations
const areCustomizationsEqual = (a?: CartCustomization[], b?: CartCustomization[]): boolean => {
  if (!a && !b) return true;
  if (!a || !b) return false;
  if (a.length !== b.length) return false;

  const sortedA = [...a].sort((x, y) => x.id.localeCompare(y.id));
  const sortedB = [...b].sort((x, y) => x.id.localeCompare(y.id));

  return sortedA.every((item, index) => item.id === sortedB[index].id);
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  appliedPromo: null,

  addItem: (item) => {
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (cartItem) =>
          cartItem.id === item.id &&
          areCustomizationsEqual(cartItem.customizations, item.customizations)
      );

      if (existingItemIndex > -1) {
        // Item exists with same customizations, increase quantity
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1,
        };
        return { items: updatedItems };
      }

      // New item or different customizations
      return { items: [...state.items, { ...item, quantity: 1 }] };
    });
    
    // Auto-apply best promo after adding item
    setTimeout(() => get().autoApplyBestPromo(), 0);
  },

  removeItem: (id, customizations) => {
    set((state) => ({
      items: state.items.filter(
        (item) => !(item.id === id && areCustomizationsEqual(item.customizations, customizations))
      ),
    }));
  },

  increaseQty: (id, customizations) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id && areCustomizationsEqual(item.customizations, customizations)
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ),
    }));
  },

  decreaseQty: (id, customizations) => {
    set((state) => {
      const item = state.items.find(
        (i) => i.id === id && areCustomizationsEqual(i.customizations, customizations)
      );

      if (item && item.quantity <= 1) {
        // Remove item if quantity would become 0
        return {
          items: state.items.filter(
            (i) => !(i.id === id && areCustomizationsEqual(i.customizations, customizations))
          ),
        };
      }

      return {
        items: state.items.map((i) =>
          i.id === id && areCustomizationsEqual(i.customizations, customizations)
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };
    });
  },

  clearCart: () => set({ items: [], appliedPromo: null }),

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce((total, item) => {
      const customizationsPrice = item.customizations?.reduce((sum, c) => sum + c.price, 0) || 0;
      return total + (item.price + customizationsPrice) * item.quantity;
    }, 0);
  },

  applyPromo: (code: string) => {
    const promo = PROMO_CODES[code.toUpperCase()];
    
    if (!promo) {
      return { success: false, message: 'Invalid promo code' };
    }

    const totalPrice = get().getTotalPrice();
    
    if (promo.minOrder && totalPrice < promo.minOrder) {
      return { 
        success: false, 
        message: `Minimum order of ₹${promo.minOrder} required for this code` 
      };
    }

    // Check if cart has eligible items for this promo
    if (promo.applicableCategories && promo.applicableCategories.length > 0) {
      const eligibleItems = get().items.filter(item => 
        item.category && promo.applicableCategories!.includes(item.category)
      );
      
      if (eligibleItems.length === 0) {
        return { 
          success: false, 
          message: `Add ${promo.applicableCategories.join(' or ')} items to use this code` 
        };
      }
    }

    set({ appliedPromo: promo });
    return { success: true, message: `${promo.title} - ${promo.discount}% OFF applied!` };
  },

  removePromo: () => {
    set({ appliedPromo: null });
  },

  getEligibleItems: () => {
    const { appliedPromo, items } = get();
    if (!appliedPromo) return [];
    
    // If no category restrictions, all items are eligible
    if (!appliedPromo.applicableCategories || appliedPromo.applicableCategories.length === 0) {
      return items;
    }
    
    return items.filter(item => 
      item.category && appliedPromo.applicableCategories!.includes(item.category)
    );
  },

  getEligibleTotal: () => {
    const eligibleItems = get().getEligibleItems();
    return eligibleItems.reduce((total, item) => {
      const customizationsPrice = item.customizations?.reduce((sum, c) => sum + c.price, 0) || 0;
      return total + (item.price + customizationsPrice) * item.quantity;
    }, 0);
  },

  getDiscount: () => {
    const { appliedPromo } = get();
    if (!appliedPromo) return 0;
    
    // Calculate discount only on eligible items
    const eligibleTotal = get().getEligibleTotal();
    if (eligibleTotal === 0) return 0;
    
    let discount = Math.round((eligibleTotal * appliedPromo.discount) / 100);
    
    // Apply max discount cap if set
    if (appliedPromo.maxDiscount && discount > appliedPromo.maxDiscount) {
      discount = appliedPromo.maxDiscount;
    }
    
    return discount;
  },

  getFinalPrice: () => {
    const totalPrice = get().getTotalPrice();
    const discount = get().getDiscount();
    return totalPrice - discount;
  },

  autoApplyBestPromo: () => {
    const { items, appliedPromo } = get();
    
    // Don't override if user already has a promo applied
    if (appliedPromo) return;
    
    // No items in cart
    if (items.length === 0) return;
    
    const totalPrice = get().getTotalPrice();
    
    // Find all applicable promos and calculate potential discount for each
    let bestPromo: PromoCode | null = null;
    let bestDiscount = 0;
    
    for (const promo of Object.values(PROMO_CODES)) {
      // Check minimum order requirement
      if (promo.minOrder && totalPrice < promo.minOrder) continue;
      
      // Calculate eligible items total for this promo
      let eligibleTotal = 0;
      
      if (!promo.applicableCategories || promo.applicableCategories.length === 0) {
        // All items eligible
        eligibleTotal = totalPrice;
      } else {
        // Only specific categories
        for (const item of items) {
          if (item.category && promo.applicableCategories.includes(item.category)) {
            const customizationsPrice = item.customizations?.reduce((sum, c) => sum + c.price, 0) || 0;
            eligibleTotal += (item.price + customizationsPrice) * item.quantity;
          }
        }
      }
      
      // Skip if no eligible items
      if (eligibleTotal === 0) continue;
      
      // Calculate discount
      let discount = Math.round((eligibleTotal * promo.discount) / 100);
      if (promo.maxDiscount && discount > promo.maxDiscount) {
        discount = promo.maxDiscount;
      }
      
      // Check if this is the best promo so far
      if (discount > bestDiscount) {
        bestDiscount = discount;
        bestPromo = promo;
      }
    }
    
    // Apply the best promo if found
    if (bestPromo) {
      set({ appliedPromo: bestPromo });
    }
  },
}));
