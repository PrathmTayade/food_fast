import { View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useRef, useCallback, useState } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';

import { icons, images, offers } from '@/constants';
import CartButton from '@/components/CartButton';
import OfferCard from '@/components/OfferCard';
import AllOffersSheet from '@/components/AllOffersSheet';
import PromoSheet from '@/components/PromoSheet';
import { useAuthStore } from '@/store/auth.store';
import { Offer } from '@/types';

export default function Home() {
  const { user } = useAuthStore();
  const offersSheetRef = useRef<BottomSheet>(null);
  const promoSheetRef = useRef<BottomSheet>(null);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  const openOffersSheet = useCallback(() => {
    offersSheetRef.current?.expand();
  }, []);

  const closeOffersSheet = useCallback(() => {
    offersSheetRef.current?.close();
  }, []);

  const handlePromoPress = useCallback((offer: Offer) => {
    setSelectedOffer(offer);
    promoSheetRef.current?.expand();
  }, []);

  const closePromoSheet = useCallback(() => {
    promoSheetRef.current?.close();
  }, []);

  const navigateToSearch = useCallback(() => {
    if (selectedOffer) {
      router.push({
        pathname: '/(tabs)/search',
        params: { category: selectedOffer.filterCategory || '' },
      });
    }
  }, [selectedOffer]);

  return (
    <SafeAreaView className="bg-white-100 flex-1">
      <FlatList
        data={offers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <OfferCard offer={item} onPromoPress={handlePromoPress} />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View className="mb-4 mt-5">
            {/* Header */}
            <View className="flex-between mb-6 flex-row">
              <View className="flex-row items-center gap-3">
                <View className="bg-primary/10 size-12 overflow-hidden rounded-full">
                  <Image source={images.avatar} className="size-full" resizeMode="cover" />
                </View>
                <View>
                  <Text className="body-medium text-gray-100">Welcome back!</Text>
                  <Text className="paragraph-bold text-dark-100">{user?.name || 'Guest'}</Text>
                </View>
              </View>
              <CartButton />
            </View>

            {/* Delivery Location */}
            <TouchableOpacity className="mb-5 flex-row items-center gap-3 rounded-2xl bg-white p-3 shadow-sm shadow-black/5">
              <View className="flex-center bg-primary/10 size-10 rounded-full">
                <Image
                  source={icons.location}
                  className="size-5"
                  resizeMode="contain"
                  tintColor="#FE8C00"
                />
              </View>
              <View className="flex-1">
                <Text className="body-medium text-gray-100">Deliver to</Text>
                <View className="flex-row items-center gap-1">
                  <Text className="paragraph-semibold text-dark-100">Home - 123 Main Street</Text>
                  <Image
                    source={icons.arrowDown}
                    className="size-4"
                    resizeMode="contain"
                    tintColor="#181C2E"
                  />
                </View>
              </View>
            </TouchableOpacity>

            {/* Search Bar - Navigate to search tab */}
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/search' as any)}
              className="mb-6 flex-row items-center gap-3 rounded-full bg-white px-4 py-3.5 shadow-sm shadow-black/5">
              <Image
                source={icons.search}
                className="size-5"
                resizeMode="contain"
                tintColor="#878787"
              />
              <Text className="font-quicksand-medium flex-1 text-gray-100">Search food...</Text>
            </TouchableOpacity>

            {/* Offers Section Title */}
            <View className="flex-between mb-2 flex-row">
              <Text className="h3-bold text-dark-100">Special Offers</Text>
              <TouchableOpacity onPress={openOffersSheet}>
                <Text className="paragraph-semibold text-primary">See All</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <AllOffersSheet ref={offersSheetRef} onClose={closeOffersSheet} />
      
      {selectedOffer && (
        <PromoSheet
          ref={promoSheetRef}
          onClose={closePromoSheet}
          onBrowse={navigateToSearch}
          discount={selectedOffer.discount}
          promoCode={selectedOffer.promoCode || ''}
          category={selectedOffer.filterCategory}
        />
      )}
    </SafeAreaView>
  );
}
