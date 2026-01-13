import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import { useRef } from 'react';
import { icons } from '@/constants';
import { MenuItem } from '@/types';
import { useCartStore } from '@/store/cart.store';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const { addItem, items, increaseQty, decreaseQty } = useCartStore();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Find item in cart
  const cartItem = items.find((i) => i.id === item.$id && !i.customizations?.length);
  const quantity = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    // Get category name
    const categoryName = typeof item.category === 'string' ? item.category : item.category?.name;

    addItem({
      id: item.$id,
      name: item.name,
      price: item.price,
      image_url: item.image_url,
      category: categoryName,
    });

    // Scale bounce animation on button
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1.15,
        friction: 3,
        tension: 200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleIncrease = () => {
    increaseQty(item.$id);
  };

  const handleDecrease = () => {
    decreaseQty(item.$id);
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
      activeOpacity={0.7}
      className="mb-4 w-[48%]"
      accessibilityLabel={`View ${item.name} details`}>
      {/* Card Container */}
      <View
        className="overflow-hidden rounded-2xl bg-white"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.06,
          shadowRadius: 8,
          elevation: 3,
          borderWidth: 1,
          borderColor: '#f3f4f6',
        }}>
        {/* Image Section */}
        <View className="relative">
          <Image source={{ uri: item.image_url }} className="h-32 w-full" resizeMode="cover" />
          {/* Rating Badge */}
          <View className="absolute left-2 top-2 flex-row items-center gap-1 rounded-full bg-white/90 px-2 py-0.5">
            <Image
              source={icons.star}
              className="size-3"
              resizeMode="contain"
              tintColor="#FE8C00"
            />
            <Text className="text-dark-100 text-[10px] font-semibold">{item.rating}</Text>
          </View>
        </View>

        {/* Content */}
        <View className="p-3">
          <Text className="text-dark-100 text-sm font-semibold" numberOfLines={1}>
            {item.name}
          </Text>

          {/* Price and Add Button */}
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-primary text-lg font-bold">₹{item.price.toFixed(0)}</Text>

            {quantity > 0 ? (
              /* Quantity Controls */
              <View className="bg-primary/10 flex-row items-center gap-2 rounded-full px-1 py-0.5">
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    handleDecrease();
                  }}
                  className="flex-center size-7 rounded-full bg-white"
                  accessibilityLabel="Decrease quantity">
                  <Image
                    source={icons.minus}
                    className="size-3"
                    resizeMode="contain"
                    tintColor="#FE8C00"
                  />
                </TouchableOpacity>

                <Text className="text-primary min-w-[20px] text-center text-sm font-bold">
                  {quantity}
                </Text>

                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    handleIncrease();
                  }}
                  className="flex-center bg-primary size-7 rounded-full"
                  accessibilityLabel="Increase quantity">
                  <Image
                    source={icons.plus}
                    className="size-3"
                    resizeMode="contain"
                    tintColor="#fff"
                  />
                </TouchableOpacity>
              </View>
            ) : (
              /* Add Button */
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <TouchableOpacity
                  onPress={(e) => {
                    e.stopPropagation();
                    handleAddToCart();
                  }}
                  className="flex-center bg-primary size-8 rounded-full"
                  accessibilityLabel={`Add ${item.name} to cart`}>
                  <Image
                    source={icons.plus}
                    className="size-3.5"
                    resizeMode="contain"
                    tintColor="#fff"
                  />
                </TouchableOpacity>
              </Animated.View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
