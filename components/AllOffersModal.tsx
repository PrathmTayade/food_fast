import { View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import { PROMO_CODES, useCartStore } from '@/store/cart.store';

interface AllOffersModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function AllOffersModal({ visible, onClose }: AllOffersModalProps) {
  const { applyPromo } = useCartStore();

  const handleApplyPromo = (code: string, category?: string) => {
    applyPromo(code);
    onClose();
    // Navigate to search with category filter if applicable
    if (category) {
      router.push({
        pathname: '/(tabs)/search',
        params: { category },
      });
    } else {
      router.push('/(tabs)/search' as any);
    }
  };

  const promoList = Object.values(PROMO_CODES);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <BlurView intensity={20} tint="dark" className="flex-1">
        <TouchableOpacity className="absolute inset-0" activeOpacity={1} onPress={onClose} />

        <View className="flex-1 justify-end">
          <View className="max-h-[85%] rounded-t-3xl bg-white">
            {/* Header */}
            <View className="flex-row items-center justify-between border-b border-gray-100 px-5 pb-3 pt-5">
              <Text className="h3-bold text-dark-100">All Offers & Promo Codes</Text>
              <TouchableOpacity onPress={onClose} className="p-2">
                <Text className="paragraph-bold text-gray-100">✕</Text>
              </TouchableOpacity>
            </View>

            {/* Promo List */}
            <ScrollView
              className="px-5 py-4"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}>
              {promoList.map((promo, index) => {
                const isAllCategories =
                  !promo.applicableCategories || promo.applicableCategories.length === 0;
                const categoryText = isAllCategories
                  ? 'All items'
                  : promo.applicableCategories!.join(', ');

                return (
                  <View
                    key={promo.code}
                    className="mb-4 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm shadow-black/5">
                    {/* Discount Header */}
                    <View
                      className="flex-row items-center justify-between px-4 py-3"
                      style={{
                        backgroundColor:
                          index % 4 === 0
                            ? '#FFF3E5'
                            : index % 4 === 1
                              ? '#E5F3FF'
                              : index % 4 === 2
                                ? '#F3E5FF'
                                : '#FFE5E5',
                      }}>
                      <View>
                        <Text className="base-bold text-dark-100">{promo.title}</Text>
                        <Text className="small-regular text-gray-100">
                          Min. order ₹{promo.minOrder || 0}
                        </Text>
                      </View>
                      <View className="bg-primary rounded-full px-3 py-1">
                        <Text className="paragraph-bold text-white">{promo.discount}% OFF</Text>
                      </View>
                    </View>

                    {/* Details */}
                    <View className="px-4 py-3">
                      <View className="mb-2 flex-row items-center">
                        <View className="border-primary/30 bg-primary/5 rounded-lg border-2 border-dashed px-3 py-1.5">
                          <Text className="paragraph-bold text-primary tracking-wider">
                            {promo.code}
                          </Text>
                        </View>
                        {promo.maxDiscount && (
                          <Text className="small-regular ml-2 text-gray-100">
                            Max ₹{promo.maxDiscount}
                          </Text>
                        )}
                      </View>

                      <Text className="small-regular mb-3 text-gray-100">
                        Applies to: <Text className="small-bold text-dark-100">{categoryText}</Text>
                      </Text>

                      <TouchableOpacity
                        onPress={() =>
                          handleApplyPromo(
                            promo.code,
                            isAllCategories ? undefined : promo.applicableCategories![0]
                          )
                        }
                        className="bg-primary/10 items-center rounded-full py-2.5"
                        activeOpacity={0.7}>
                        <Text className="paragraph-semibold text-primary">Apply & Shop Now</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </BlurView>
    </Modal>
  );
}
