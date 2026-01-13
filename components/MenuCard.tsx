import { View, Text, Image, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { icons } from '@/constants';
import { MenuItem } from '@/type';
import { useCartStore } from '@/store/cart.store';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: item.$id,
      name: item.name,
      price: item.price,
      image_url: item.image_url,
    });
  };

  const handlePress = () => {
    router.push({
      pathname: '/details',
      params: { id: item.$id },
    });
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className="mb-6 w-[47%] overflow-visible"
      accessibilityLabel={`View ${item.name} details`}>
      {/* Card Container */}
      <View className="mt-14 rounded-3xl bg-white px-3 pb-4 pt-16 shadow-md shadow-black/10">
        {/* Floating Image */}
        <View className="absolute -top-12 left-0 right-0 items-center">
          <View className="bg-primary/5 rounded-full p-2">
            <Image source={{ uri: item.image_url }} className="size-24" resizeMode="contain" />
          </View>
        </View>

        {/* Content */}
        <Text className="paragraph-bold text-dark-100 text-center" numberOfLines={1}>
          {item.name}
        </Text>

        <View className="mt-1 flex-row items-center justify-center gap-1">
          <Image source={icons.star} className="size-4" resizeMode="contain" tintColor="#FE8C00" />
          <Text className="body-medium text-gray-100">{item.rating}</Text>
        </View>

        <View className="mt-3 w-full flex-row items-center justify-between">
          <Text className="base-bold text-dark-100">₹{item.price.toFixed(0)}</Text>

          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            className="flex-center bg-primary size-9 rounded-full"
            accessibilityLabel={`Add ${item.name} to cart`}>
            <Image source={icons.plus} className="size-4" resizeMode="contain" tintColor="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
