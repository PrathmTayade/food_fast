import { View, Text, FlatList, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import CustomHeader from '@/components/CustomHeader';
import CartItem from '@/components/CartItem';
import CustomButton from '@/components/CustomButton';
import { useCartStore } from '@/store/cart.store';
import { images } from '@/constants';

export default function Cart() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();
  const deliveryFee = totalPrice > 200 ? 0 : 40;
  const grandTotal = totalPrice + deliveryFee;

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart first');
      return;
    }

    // Here you would integrate with payment gateway
    Alert.alert(
      'Order Placed!',
      `Your order of ₹${grandTotal.toFixed(0)} has been placed successfully!`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            router.replace('/(tabs)' as any);
          },
        },
      ]
    );
  };

  const renderEmptyState = () => (
    <View className="flex-center flex-1 py-10">
      <Image source={images.emptyState} className="size-48" resizeMode="contain" />
      <Text className="h3-bold text-dark-100 mt-4">Your Cart is Empty</Text>
      <Text className="paragraph-medium mt-2 px-10 text-center text-gray-100">
        Looks like you haven&apos;t added any items to your cart yet.
      </Text>
      <CustomButton
        title="Start Ordering"
        onPress={() => router.push('/(tabs)/search' as any)}
        containerStyles="mt-6 w-48"
      />
    </View>
  );

  return (
    <SafeAreaView className="bg-white-100 flex-1">
      <View className="flex-1 px-5 pt-5">
        <Text className="h1-bold text-dark-100 mb-6">Cart</Text>

        {items.length === 0 ? (
          renderEmptyState()
        ) : (
          <>
            <FlatList
              data={items}
              keyExtractor={(item, index) =>
                `${item.id}-${item.customizations?.map((c) => c.id).join('-') || index}`
              }
              renderItem={({ item }) => <CartItem item={item} />}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 280 }}
              ListFooterComponent={() => (
                /* Order Summary */
                <View className="mt-4 rounded-2xl bg-white p-5 shadow-sm shadow-black/5">
                  <Text className="h3-bold text-dark-100 mb-4">Order Summary</Text>

                  <View className="flex-between mb-3 flex-row">
                    <Text className="paragraph-medium text-gray-100">Subtotal</Text>
                    <Text className="paragraph-semibold text-dark-100">
                      ₹{totalPrice.toFixed(0)}
                    </Text>
                  </View>

                  <View className="flex-between mb-3 flex-row">
                    <Text className="paragraph-medium text-gray-100">Delivery Fee</Text>
                    <Text className="paragraph-semibold text-dark-100">
                      {deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(0)}`}
                    </Text>
                  </View>

                  {deliveryFee > 0 && (
                    <View className="bg-primary/10 mb-3 rounded-lg p-2">
                      <Text className="body-medium text-primary text-center">
                        Add ₹{(200 - totalPrice).toFixed(0)} more for free delivery!
                      </Text>
                    </View>
                  )}

                  <View className="my-3 h-px bg-gray-200" />

                  <View className="flex-between flex-row">
                    <Text className="base-bold text-dark-100">Total</Text>
                    <Text className="h3-bold text-primary">₹{grandTotal.toFixed(0)}</Text>
                  </View>
                </View>
              )}
            />

            {/* Sticky Checkout Button */}
            <View className="absolute bottom-28 left-5 right-5">
              <CustomButton title="Proceed to Checkout" onPress={handleCheckout} />
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
