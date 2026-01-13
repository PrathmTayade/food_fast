import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { forwardRef, useCallback, useMemo } from 'react';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, { BottomSheetScrollView, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { PROMO_CODES, useCartStore } from '@/store/cart.store';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface AllOffersSheetProps {
  onClose: () => void;
}

const AllOffersSheet = forwardRef<BottomSheet, AllOffersSheetProps>(({ onClose }, ref) => {
  const { applyPromo } = useCartStore();
  const insets = useSafeAreaInsets();

  // Calculate max height that respects safe area
  const maxHeight = SCREEN_HEIGHT - insets.top - 40;
  const snapPoints = useMemo(() => ['60%', maxHeight], [maxHeight]);

  const handleApplyPromo = (code: string, category?: string) => {
    applyPromo(code);
    onClose();
    if (category) {
      router.push({
        pathname: '/(tabs)/search',
        params: { category },
      });
    } else {
      router.push('/(tabs)/search' as any);
    }
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
        pressBehavior="close"
      />
    ),
    []
  );

  const promoList = Object.values(PROMO_CODES);

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      topInset={insets.top}
      backdropComponent={renderBackdrop}
      onClose={onClose}
      backgroundStyle={{ backgroundColor: '#fff', borderRadius: 24 }}
      handleIndicatorStyle={{ backgroundColor: '#ccc', width: 40 }}>
      {/* Header */}
      <View className="flex-row items-center justify-between border-b border-gray-100 px-5 pb-3">
        <Text className="h3-bold text-dark-100">All Offers & Promo Codes</Text>
        <TouchableOpacity onPress={onClose} className="p-2">
          <Text className="paragraph-bold text-gray-100">✕</Text>
        </TouchableOpacity>
      </View>

      {/* Promo List */}
      <BottomSheetScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}>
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
                    <Text className="paragraph-bold text-primary tracking-wider">{promo.code}</Text>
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
      </BottomSheetScrollView>
    </BottomSheet>
  );
});

AllOffersSheet.displayName = 'AllOffersSheet';

export default AllOffersSheet;
