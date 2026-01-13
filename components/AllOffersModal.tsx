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
        <TouchableOpacity
          className="absolute inset-0"
          activeOpacity={1}
          onPress={onClose}
        />
        
        <View className="flex-1 justify-end">
          <View className="bg-white rounded-t-3xl max-h-[85%]">
            {/* Header */}
            <View className="flex-row items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100">
              <Text className="h3-bold text-dark-100">All Offers & Promo Codes</Text>
              <TouchableOpacity onPress={onClose} className="p-2">
                <Text className="paragraph-bold text-gray-100">✕</Text>
              </TouchableOpacity>
            </View>

            {/* Promo List */}
            <ScrollView 
              className="px-5 py-4"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
            >
              {promoList.map((promo, index) => {
                const isAllCategories = !promo.applicableCategories || promo.applicableCategories.length === 0;
                const categoryText = isAllCategories 
                  ? 'All items' 
                  : promo.applicableCategories!.join(', ');
                
                return (
                  <View 
                    key={promo.code}
                    className="mb-4 rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-sm shadow-black/5"
                  >
                    {/* Discount Header */}
                    <View 
                      className="px-4 py-3 flex-row items-center justify-between"
                      style={{ 
                        backgroundColor: index % 4 === 0 ? '#FFF3E5' : 
                                        index % 4 === 1 ? '#E5F3FF' : 
                                        index % 4 === 2 ? '#F3E5FF' : '#FFE5E5' 
                      }}
                    >
                      <View>
                        <Text className="base-bold text-dark-100">{promo.title}</Text>
                        <Text className="small-regular text-gray-100">Min. order ₹{promo.minOrder || 0}</Text>
                      </View>
                      <View className="bg-primary rounded-full px-3 py-1">
                        <Text className="paragraph-bold text-white">{promo.discount}% OFF</Text>
                      </View>
                    </View>

                    {/* Details */}
                    <View className="px-4 py-3">
                      <View className="flex-row items-center mb-2">
                        <View className="rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 px-3 py-1.5">
                          <Text className="paragraph-bold text-primary tracking-wider">{promo.code}</Text>
                        </View>
                        {promo.maxDiscount && (
                          <Text className="small-regular text-gray-100 ml-2">Max ₹{promo.maxDiscount}</Text>
                        )}
                      </View>
                      
                      <Text className="small-regular text-gray-100 mb-3">
                        Applies to: <Text className="small-bold text-dark-100">{categoryText}</Text>
                      </Text>

                      <TouchableOpacity
                        onPress={() => handleApplyPromo(
                          promo.code, 
                          isAllCategories ? undefined : promo.applicableCategories![0]
                        )}
                        className="bg-primary/10 rounded-full py-2.5 items-center"
                        activeOpacity={0.7}
                      >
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
