import { View, Text, Image, TouchableOpacity } from 'react-native';
import { icons } from '@/constants';
import { CartItemType } from '@/type';
import { useCartStore } from '@/store/cart.store';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { increaseQty, decreaseQty, removeItem } = useCartStore();

  const customizationsPrice = item.customizations?.reduce((sum, c) => sum + c.price, 0) || 0;
  const itemTotal = (item.price + customizationsPrice) * item.quantity;

  return (
    <View className="mb-3 flex-row items-center rounded-2xl bg-white p-3 shadow-sm shadow-black/10">
      {/* Image Container */}
      <View className="bg-primary/10 mr-3 size-20 items-center justify-center rounded-xl">
        <Image source={{ uri: item.image_url }} className="size-16" resizeMode="contain" />
      </View>

      {/* Item Details */}
      <View className="flex-1">
        <Text className="paragraph-bold text-dark-100" numberOfLines={1}>
          {item.name}
        </Text>

        {item.customizations && item.customizations.length > 0 && (
          <Text className="body-regular text-gray-100" numberOfLines={1}>
            {item.customizations.map((c) => c.name).join(', ')}
          </Text>
        )}

        <Text className="paragraph-semibold text-primary mt-1">₹{itemTotal.toFixed(0)}</Text>
      </View>

      {/* Actions */}
      <View className="items-end gap-2">
        {/* Delete Button */}
        <TouchableOpacity
          onPress={() => removeItem(item.id, item.customizations)}
          className="p-1"
          accessibilityLabel="Remove item">
          <Image source={icons.trash} className="size-5" resizeMode="contain" tintColor="#F14141" />
        </TouchableOpacity>

        {/* Quantity Controls */}
        <View className="flex-row items-center gap-2">
          <TouchableOpacity
            onPress={() => decreaseQty(item.id, item.customizations)}
            className="bg-primary/10 size-7 items-center justify-center rounded-md"
            accessibilityLabel="Decrease quantity">
            <Image
              source={icons.minus}
              className="size-3"
              resizeMode="contain"
              tintColor="#FE8C00"
            />
          </TouchableOpacity>

          <Text className="paragraph-semibold text-dark-100 min-w-[24px] text-center">
            {item.quantity}
          </Text>

          <TouchableOpacity
            onPress={() => increaseQty(item.id, item.customizations)}
            className="bg-primary/10 size-7 items-center justify-center rounded-md"
            accessibilityLabel="Increase quantity">
            <Image
              source={icons.plus}
              className="size-3"
              resizeMode="contain"
              tintColor="#FE8C00"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
