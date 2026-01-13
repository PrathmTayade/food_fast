import { View, Text, TouchableOpacity, Linking, Alert } from 'react-native';
import { forwardRef, useCallback, useMemo } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { useCartStore } from '@/store/cart.store';

interface CheckoutSheetProps {
  onClose: () => void;
}

const CheckoutSheet = forwardRef<BottomSheet, CheckoutSheetProps>(({ onClose }, ref) => {
  const insets = useSafeAreaInsets();
  const { clearCart, getFinalPrice } = useCartStore();
  const snapPoints = useMemo(() => ['75%'], []);

  const handleOrderPlaced = (appName: string) => {
    const orderTotal = getFinalPrice();
    clearCart();
    onClose();
    
    // Show order confirmation
    setTimeout(() => {
      Alert.alert(
        '🎉 Order Placed!',
        `Your order of ₹${orderTotal.toFixed(0)} is being processed via ${appName}.\n\nEnjoy your meal!`,
        [{ text: 'Thanks!', style: 'default' }]
      );
    }, 500);
  };

  const openZomato = async () => {
    const zomatoUrl = 'zomato://order';
    const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.application.zomato';

    try {
      const supported = await Linking.canOpenURL(zomatoUrl);
      if (supported) {
        await Linking.openURL(zomatoUrl);
      } else {
        await Linking.openURL(playStoreUrl);
      }
    } catch {
      await Linking.openURL(playStoreUrl);
    }
    handleOrderPlaced('Zomato');
  };

  const openSwiggy = async () => {
    const swiggyUrl = 'swiggy://explore';
    const playStoreUrl = 'https://play.google.com/store/apps/details?id=in.swiggy.android';

    try {
      const supported = await Linking.canOpenURL(swiggyUrl);
      if (supported) {
        await Linking.openURL(swiggyUrl);
      } else {
        await Linking.openURL(playStoreUrl);
      }
    } catch {
      await Linking.openURL(playStoreUrl);
    }
    handleOrderPlaced('Swiggy');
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
        {/* Header */}
        <View className="bg-primary/10 items-center px-6 py-6">
          <Text className="mb-2 text-5xl">🚴‍♂️💨</Text>
          <Text className="h2-bold text-dark-100 text-center">
            Oops! Our Delivery Guy{'\n'}is on Vacation!
          </Text>
        </View>

        {/* Content */}
        <View className="flex-1 px-6 py-5">
          <Text className="paragraph-medium mb-2 text-center text-gray-100">
            He said something about "finding himself" in Goa... 🏖️
          </Text>
          <Text className="paragraph-medium mb-5 text-center text-gray-100">
            But don't worry! You can still satisfy your cravings with our trusted partners:
          </Text>

          {/* App Buttons */}
          <TouchableOpacity
            onPress={openZomato}
            activeOpacity={0.8}
            className="mb-3 flex-row items-center justify-center rounded-2xl px-6 py-4"
            style={{
              backgroundColor: '#E23744',
              shadowColor: '#E23744',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}>
            <Text style={{ fontSize: 22, marginRight: 8 }}>🍽️</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>
              Order on Zomato
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={openSwiggy}
            activeOpacity={0.8}
            className="mb-4 flex-row items-center justify-center rounded-2xl px-6 py-4"
            style={{
              backgroundColor: '#FC8019',
              shadowColor: '#FC8019',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 4,
            }}>
            <Text style={{ fontSize: 22, marginRight: 8 }}>🛵</Text>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' }}>
              Order on Swiggy
            </Text>
          </TouchableOpacity>

          <Text className="small-regular mb-3 text-center text-gray-400">
            P.S. We promise to bring him back soon! 🤞
          </Text>

          <TouchableOpacity onPress={onClose} className="items-center py-2">
            <Text className="paragraph-medium text-gray-100">Maybe Later</Text>
          </TouchableOpacity>
          <View style={{ height: insets.bottom + 80 }} />
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
});

CheckoutSheet.displayName = 'CheckoutSheet';

export default CheckoutSheet;
