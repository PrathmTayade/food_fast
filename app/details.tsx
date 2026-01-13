import { View, Text, Image, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { icons } from '@/constants';
import CustomHeader from '@/components/CustomHeader';
import CustomButton from '@/components/CustomButton';
import CartButton from '@/components/CartButton';
import { getMenuItem } from '@/lib/appwrite';
import { MenuItem } from '@/type';
import { useCartStore } from '@/store/cart.store';

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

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

    for (let i = 0; i < quantity; i++) {
      addItem({
        id: item.$id,
        name: item.name,
        price: item.price,
        image_url: item.image_url,
      });
    }

    router.back();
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

        {/* Food Image */}
        <View className="mx-5 items-center rounded-3xl bg-white py-8 shadow-sm shadow-black/5">
          <View className="bg-primary/5 rounded-full p-4">
            <Image source={{ uri: item.image_url }} className="size-48" resizeMode="contain" />
          </View>
        </View>

        {/* Food Info */}
        <View className="mt-6 px-5">
          <View className="flex-between flex-row">
            <Text className="h1-bold text-dark-100 flex-1" numberOfLines={2}>
              {item.name}
            </Text>
            <Text className="h1-bold text-primary">₹{item.price.toFixed(0)}</Text>
          </View>

          {/* Rating */}
          <View className="mt-2 flex-row items-center gap-2">
            <Image
              source={icons.star}
              className="size-5"
              resizeMode="contain"
              tintColor="#FE8C00"
            />
            <Text className="paragraph-semibold text-dark-100">{item.rating}</Text>
            <Text className="paragraph-medium text-gray-100">
              ({Math.floor(Math.random() * 500) + 50} reviews)
            </Text>
          </View>

          {/* Description */}
          <Text className="paragraph-medium mt-4 leading-6 text-gray-100">
            {item.description ||
              'A delicious meal prepared with fresh ingredients and served with love. Perfect for satisfying your cravings!'}
          </Text>

          {/* Nutrition Info */}
          <View className="mt-6 flex-row gap-4">
            <View className="flex-1 items-center rounded-2xl bg-white p-4 shadow-sm shadow-black/5">
              <Image
                source={icons.clock}
                className="mb-2 size-6"
                resizeMode="contain"
                tintColor="#FE8C00"
              />
              <Text className="paragraph-bold text-dark-100">{item.calories || 350}</Text>
              <Text className="body-regular text-gray-100">Calories</Text>
            </View>

            <View className="flex-1 items-center rounded-2xl bg-white p-4 shadow-sm shadow-black/5">
              <Image
                source={icons.star}
                className="mb-2 size-6"
                resizeMode="contain"
                tintColor="#FE8C00"
              />
              <Text className="paragraph-bold text-dark-100">{item.protein || 25}g</Text>
              <Text className="body-regular text-gray-100">Protein</Text>
            </View>

            <View className="flex-1 items-center rounded-2xl bg-white p-4 shadow-sm shadow-black/5">
              <Image
                source={icons.clock}
                className="mb-2 size-6"
                resizeMode="contain"
                tintColor="#FE8C00"
              />
              <Text className="paragraph-bold text-dark-100">15-20</Text>
              <Text className="body-regular text-gray-100">Minutes</Text>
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
        <CustomButton title="Add to Cart" onPress={handleAddToCart} />
      </View>
    </SafeAreaView>
  );
}
