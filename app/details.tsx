import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { icons } from '@/constants';
import CustomHeader from '@/components/CustomHeader';
import CustomButton from '@/components/CustomButton';
import CartButton from '@/components/CartButton';
import { getMenuItem } from '@/lib/appwrite';
import { MenuItem } from '@/types';
import { useCartStore } from '@/store/cart.store';

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;

  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const fetchItem = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const result = await getMenuItem(id);
        setItem(result);
      } catch (error) {
        console.error('Error fetching item:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleAddToCart = () => {
    if (!item) return;

    // Get category name
    const categoryName = typeof item.category === 'string' ? item.category : item.category?.name;

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: item.$id,
        name: item.name,
        price: item.price,
        image_url: item.image_url,
        category: categoryName,
      });
    }

    // Show success animation
    setAddedToCart(true);

    // Button scale animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Checkmark animation
    Animated.timing(checkAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Navigate back after delay
    setTimeout(() => {
      router.back();
    }, 1000);
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-center bg-white-100 flex-1">
        <ActivityIndicator size="large" color="#FE8C00" />
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView className="bg-white-100 flex-1">
        <View className="px-5 pt-5">
          <CustomHeader title="Not Found" />
        </View>
        <View className="flex-center flex-1">
          <Text className="h3-bold text-dark-100">Item not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="bg-white-100 flex-1">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}>
        <View className="px-5 pt-5">
          <CustomHeader title="Details" rightComponent={<CartButton />} />
        </View>

        {/* Food Image - Full Width Hero */}
        <View 
          className="mx-4 overflow-hidden rounded-2xl bg-white"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 4,
            borderWidth: 1,
            borderColor: '#f3f4f6',
          }}
        >
          <Image 
            source={{ uri: item.image_url }} 
            className="w-full h-64" 
            resizeMode="cover" 
          />
          
          {/* Floating badge */}
          <View className="absolute top-3 right-3 bg-white/90 px-2.5 py-1 rounded-full flex-row items-center gap-1 border border-gray-100">
            <Image source={icons.star} className="size-3.5" resizeMode="contain" tintColor="#FE8C00" />
            <Text className="text-dark-100 text-xs font-bold">{item.rating}</Text>
          </View>
        </View>

        {/* Food Info */}
        <View className="mt-6 px-5">
          <View className="flex-row items-start justify-between">
            <View className="flex-1 mr-4">
              <Text className="h1-bold text-dark-100" numberOfLines={2}>
                {item.name}
              </Text>
              {/* Category tag */}
              {item.category && (
                <View className="mt-2 self-start bg-primary/10 px-3 py-1 rounded-full">
                  <Text className="text-xs font-semibold text-primary">
                    {typeof item.category === 'string' ? item.category : item.category?.name}
                  </Text>
                </View>
              )}
            </View>
            <View className="items-end">
              <Text className="text-xs text-gray-400">Price</Text>
              <Text className="h1-bold text-primary">₹{item.price.toFixed(0)}</Text>
            </View>
          </View>

          {/* Rating - Enhanced */}
          <View className="mt-4 flex-row items-center gap-3">
            <View className="flex-row items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-full">
              <Image
                source={icons.star}
                className="size-4"
                resizeMode="contain"
                tintColor="#F59E0B"
              />
              <Text className="font-bold text-amber-600">{item.rating}</Text>
            </View>
            <Text className="paragraph-medium text-gray-100">
              ({Math.floor(Math.random() * 500) + 50} reviews)
            </Text>
          </View>

          {/* Description - Enhanced */}
          <View className="mt-5 bg-gray-50 rounded-2xl p-4">
            <Text className="paragraph-bold text-dark-100 mb-2">About this dish</Text>
            <Text className="paragraph-medium leading-6 text-gray-100">
              {item.description ||
                'A delicious meal prepared with fresh ingredients and served with love. Perfect for satisfying your cravings!'}
            </Text>
          </View>

          {/* Nutrition Info - Enhanced */}
          <View className="mt-5">
            <Text className="paragraph-bold text-dark-100 mb-3">Nutrition Info</Text>
            <View className="flex-row gap-3">
            <View className="flex-1 items-center rounded-2xl bg-orange-50 border border-orange-100 p-4">
              <View className="bg-orange-100 rounded-full p-2 mb-2">
                <Image
                  source={icons.clock}
                  className="size-5"
                  resizeMode="contain"
                  tintColor="#F97316"
                />
              </View>
              <Text className="paragraph-bold text-dark-100">{item.calories || 350}</Text>
              <Text className="text-xs text-gray-400">Calories</Text>
            </View>

            <View className="flex-1 items-center rounded-2xl bg-green-50 border border-green-100 p-4">
              <View className="bg-green-100 rounded-full p-2 mb-2">
                <Image
                  source={icons.star}
                  className="size-5"
                  resizeMode="contain"
                  tintColor="#22C55E"
                />
              </View>
              <Text className="paragraph-bold text-dark-100">{item.protein || 25}g</Text>
              <Text className="text-xs text-gray-400">Protein</Text>
            </View>

            <View className="flex-1 items-center rounded-2xl bg-blue-50 border border-blue-100 p-4">
              <View className="bg-blue-100 rounded-full p-2 mb-2">
                <Image
                  source={icons.clock}
                  className="size-5"
                  resizeMode="contain"
                  tintColor="#3B82F6"
                />
              </View>
              <Text className="paragraph-bold text-dark-100">15-20</Text>
              <Text className="text-xs text-gray-400">Minutes</Text>
            </View>
          </View>
          </View>

          {/* Quantity Selector */}
          <View className="flex-between mt-6 flex-row rounded-2xl bg-white p-4 shadow-sm shadow-black/5">
            <Text className="paragraph-bold text-dark-100">Quantity</Text>
            <View className="flex-row items-center gap-4">
              <TouchableOpacity
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                className="flex-center bg-primary/10 size-10 rounded-full">
                <Image
                  source={icons.minus}
                  className="size-4"
                  resizeMode="contain"
                  tintColor="#FE8C00"
                />
              </TouchableOpacity>

              <Text className="base-bold text-dark-100 min-w-[32px] text-center">{quantity}</Text>

              <TouchableOpacity
                onPress={() => setQuantity(quantity + 1)}
                className="flex-center bg-primary/10 size-10 rounded-full">
                <Image
                  source={icons.plus}
                  className="size-4"
                  resizeMode="contain"
                  tintColor="#FE8C00"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View className="absolute bottom-0 left-0 right-0 bg-white px-5 py-4 shadow-lg shadow-black/10">
        <View className="flex-between mb-3 flex-row">
          <Text className="paragraph-medium text-gray-100">Total Price</Text>
          <Text className="h3-bold text-primary">₹{(item.price * quantity).toFixed(0)}</Text>
        </View>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <CustomButton
            title={addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            onPress={handleAddToCart}
            containerStyles={addedToCart ? 'bg-green-500' : ''}
            disabled={addedToCart}
          />
        </Animated.View>
        {addedToCart && (
          <Animated.View
            style={{ opacity: checkAnim }}
            className="absolute left-0 right-0 top-0 items-center">
            <View className="rounded-full bg-green-500 px-4 py-2">
              <Text className="font-bold text-white">Item added! Redirecting...</Text>
            </View>
          </Animated.View>
        )}
      </View>
    </SafeAreaView>
  );
}
