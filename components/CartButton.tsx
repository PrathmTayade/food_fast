import { View, Text, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { icons } from '@/constants';
import { useCartStore } from '@/store/cart.store';

interface CartButtonProps {
  containerStyles?: string;
}

export default function CartButton({ containerStyles }: CartButtonProps) {
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <TouchableOpacity
      onPress={() => router.push('/(tabs)/cart')}
      className={`cart-btn ${containerStyles}`}
      accessibilityLabel="Go to cart">
      <Image source={icons.bag} className="size-5" resizeMode="contain" tintColor="#fff" />
      {totalItems > 0 && (
        <View className="cart-badge">
          <Text className="small-bold text-white">{totalItems > 99 ? '99+' : totalItems}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
