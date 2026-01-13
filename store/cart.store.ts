import { create } from 'zustand';
import { CartItemType, CartCustomization } from '@/type';

interface CartStore {
  items: CartItemType[];
  addItem: (item: Omit<CartItemType, 'quantity'>) => void;
  removeItem: (id: string, customizations?: CartCustomization[]) => void;
  increaseQty: (id: string, customizations?: CartCustomization[]) => void;
  decreaseQty: (id: string, customizations?: CartCustomization[]) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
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

  clearCart: () => set({ items: [] }),

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce((total, item) => {
      const customizationsPrice = item.customizations?.reduce((sum, c) => sum + c.price, 0) || 0;
      return total + (item.price + customizationsPrice) * item.quantity;
    }, 0);
  },
}));
