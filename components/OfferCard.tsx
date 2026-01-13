import { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Offer } from '@/types';
import { icons } from '@/constants';
import PromoModal from './PromoModal';

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const handlePress = () => {
    if (offer.promoCode) {
      setShowModal(true);
    } else {
      navigateToSearch();
    }
  };

  const navigateToSearch = () => {
    router.push({
      pathname: '/(tabs)/search',
      params: { category: offer.filterCategory || '' },
    });
  };

  return (
    <>
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.9}
        className="my-3 h-44 w-full flex-row items-center overflow-hidden rounded-2xl px-5 shadow-md shadow-black/10"
        style={{ backgroundColor: offer.bgColor }}>
        <View className="flex-1 gap-2 py-4">
          <View className="bg-primary self-start rounded-full px-3 py-1">
            <Text className="small-bold text-white">{offer.discount}</Text>
          </View>
          <Text className="h3-bold text-dark-100">{offer.title}</Text>
          <Text className="body-regular text-gray-100">{offer.subtitle}</Text>
          <View className="mt-1 flex-row items-center gap-1">
            <Text className="paragraph-semibold text-primary">Order Now</Text>
            <Image
              source={icons.arrowRight}
              className="size-4"
              resizeMode="contain"
              tintColor="#FE8C00"
            />
          </View>
        </View>
        <View className="h-full items-center justify-center">
          <Image source={offer.image} className="size-32" resizeMode="contain" />
        </View>
      </TouchableOpacity>

      <PromoModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onBrowse={navigateToSearch}
        discount={offer.discount}
        promoCode={offer.promoCode || ''}
        category={offer.filterCategory}
      />
    </>
  );
}
