import { useState, forwardRef, useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { icons } from '@/constants';
import { useCartStore } from '@/store/cart.store';

interface PromoSheetProps {
  onClose: () => void;
  onBrowse: () => void;
  discount: string;
  promoCode: string;
  category?: string;
}

const PromoSheet = forwardRef<BottomSheet, PromoSheetProps>(
  ({ onClose, onBrowse, discount, promoCode, category }, ref) => {
    const { applyPromo } = useCartStore();
    const [copied, setCopied] = useState(false);
    const insets = useSafeAreaInsets();
    const snapPoints = useMemo(() => ['70%'], []);

    const handleApplyAndBrowse = () => {
      applyPromo(promoCode);
      onClose();
      onBrowse();
    };

    const handleCopyCode = async () => {
      await Clipboard.setStringAsync(promoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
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

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        onClose={onClose}
        backgroundStyle={{ backgroundColor: '#fff', borderRadius: 24 }}
        handleIndicatorStyle={{ backgroundColor: '#ccc', width: 40 }}>
        <BottomSheetView style={{ flex: 1 }}>
          {/* Header with gradient background */}
          <View className="bg-primary items-center px-6 pb-6 pt-4">
            <View className="mb-2 rounded-full bg-white/20 p-3">
              <Image
                source={icons.check}
                className="size-8"
                resizeMode="contain"
                tintColor="#FFFFFF"
              />
            </View>
            <Text className="h2-bold text-center text-white">Offer Unlocked!</Text>
            <View className="mt-2 rounded-full bg-white/20 px-4 py-1">
              <Text className="paragraph-bold text-white">{discount}</Text>
            </View>
          </View>

          {/* Content */}
          <View className="px-6 py-5">
            <Text className="paragraph-medium mb-3 text-center text-gray-100">
              This code will be applied to your cart
            </Text>

            {/* Promo Code Box with Copy Button */}
            <TouchableOpacity
              onPress={handleCopyCode}
              activeOpacity={0.7}
              className="border-primary/30 bg-primary/5 mb-2 flex-row items-center justify-center rounded-xl border-2 border-dashed px-4 py-3">
              <Text className="h3-bold text-primary tracking-widest">{promoCode}</Text>
              <View className="bg-primary/10 ml-3 rounded-lg p-1.5">
                <Image
                  source={copied ? icons.check : icons.pencil}
                  className="size-4"
                  resizeMode="contain"
                  tintColor="#FE8C00"
                />
              </View>
            </TouchableOpacity>
            <Text className="small-regular mb-4 text-center text-gray-100">
              {copied ? '✓ Copied to clipboard!' : 'Tap to copy code'}
            </Text>

            {category && (
              <Text className="paragraph-regular mb-4 text-center text-gray-100">
                Best with <Text className="paragraph-semibold text-dark-100">{category}</Text> items
              </Text>
            )}

            {/* Buttons */}
            <TouchableOpacity
              onPress={handleApplyAndBrowse}
              className="bg-primary mb-3 flex-row items-center justify-center rounded-full py-4"
              activeOpacity={0.8}>
              <Text className="paragraph-bold text-white">Apply & Browse</Text>
              <Image
                source={icons.arrowRight}
                className="ml-2 size-5"
                resizeMode="contain"
                tintColor="#FFFFFF"
              />
            </TouchableOpacity>

            <TouchableOpacity onPress={onClose} className="items-center py-2" activeOpacity={0.7}>
              <Text className="paragraph-medium text-gray-100">Maybe Later</Text>
            </TouchableOpacity>
            <View style={{ height: insets.bottom + 80 }} />
          </View>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

PromoSheet.displayName = 'PromoSheet';

export default PromoSheet;
