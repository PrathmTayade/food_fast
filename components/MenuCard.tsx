import { View, Text, Image, TouchableOpacity, Animated } from 'react-native';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { icons } from '@/constants';
import { MenuItem } from '@/types';
import { useCartStore } from '@/store/cart.store';

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [showAdded, setShowAdded] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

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

    // Trigger animations
    setShowAdded(true);
    
    // Scale animation on button
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Fade in/out the "Added!" text
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.delay(800),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => setShowAdded(false));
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

          <View className="items-center">
            {showAdded && (
              <Animated.View 
                style={{ opacity: fadeAnim }}
                className="absolute -top-6 bg-green-500 px-2 py-1 rounded-full"
              >
                <Text className="text-white text-[10px] font-bold">Added!</Text>
              </Animated.View>
            )}
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  handleAddToCart();
                }}
                className={`flex-center size-9 rounded-full ${showAdded ? 'bg-green-500' : 'bg-primary'}`}
                accessibilityLabel={`Add ${item.name} to cart`}>
                <Image 
                  source={showAdded ? icons.check : icons.plus} 
                  className="size-4" 
                  resizeMode="contain" 
                  tintColor="#fff" 
                />
              </TouchableOpacity>
            </Animated.View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
