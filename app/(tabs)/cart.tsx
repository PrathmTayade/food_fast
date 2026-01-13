import { View, Text, FlatList, Image, Alert, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import CustomHeader from '@/components/CustomHeader';
import CartItem from '@/components/CartItem';
import CustomButton from '@/components/CustomButton';
import { useCartStore, PROMO_CODES } from '@/store/cart.store';
import { images, icons } from '@/constants';

export default function Cart() {
  const {
    items,
    getTotalPrice,
    clearCart,
    appliedPromo,
    applyPromo,
    removePromo,
    getDiscount,
    getFinalPrice,
    getEligibleItems,
    getEligibleTotal,
  } = useCartStore();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [showChangePromo, setShowChangePromo] = useState(false);

  const totalPrice = getTotalPrice();
  const discount = getDiscount();
  const finalPrice = getFinalPrice();
  const deliveryFee = finalPrice > 200 ? 0 : 40;
  const grandTotal = finalPrice + deliveryFee;

  const eligibleItems = getEligibleItems();
  const eligibleTotal = getEligibleTotal();
  const eligibleItemIds = new Set(eligibleItems.map((item) => item.id));

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart first');
      return;
    }

    // Here you would integrate with payment gateway
    Alert.alert(
      'Order Placed!',
      `Your order of ₹${grandTotal.toFixed(0)} has been placed successfully!${appliedPromo ? `\n\nYou saved ₹${discount} with ${appliedPromo.code}!` : ''}`,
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
              renderItem={({ item }) => (
                <CartItem item={item} isEligibleForDiscount={eligibleItemIds.has(item.id)} />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 280 }}
              ListFooterComponent={() => (
                <>
                  {/* Eligible Items Info */}
                  {appliedPromo &&
                    appliedPromo.applicableCategories &&
                    appliedPromo.applicableCategories.length > 0 && (
                      <View className="mt-4 rounded-2xl border border-green-200 bg-green-50 p-4">
                        <View className="mb-2 flex-row items-center">
                          <Image
                            source={icons.check}
                            className="mr-2 size-5"
                            tintColor="#16A34A"
                            resizeMode="contain"
                          />
                          <Text className="paragraph-bold text-green-700">
                            {eligibleItems.length} item{eligibleItems.length !== 1 ? 's' : ''}{' '}
                            eligible for {appliedPromo.discount}% OFF
                          </Text>
                        </View>
                        <Text className="small-regular text-green-600">
                          Applies to: {appliedPromo.applicableCategories.join(', ')}
                        </Text>
                        {eligibleTotal > 0 && (
                          <Text className="small-bold mt-1 text-green-700">
                            Discount on ₹{eligibleTotal} = -₹{discount}
                            {appliedPromo.maxDiscount &&
                              discount >= appliedPromo.maxDiscount &&
                              ' (max cap applied)'}
                          </Text>
                        )}
                      </View>
                    )}

                  {/* Promo Code Section */}
                  <View className="mt-4 rounded-2xl bg-white p-5 shadow-sm shadow-black/5">
                    <View className="mb-3 flex-row items-center justify-between">
                      <Text className="base-bold text-dark-100">Promo Code</Text>
                      {appliedPromo && !showChangePromo && (
                        <TouchableOpacity onPress={() => setShowChangePromo(true)}>
                          <Text className="paragraph-medium text-primary">Change</Text>
                        </TouchableOpacity>
                      )}
                    </View>

                    {appliedPromo && !showChangePromo ? (
                      <View>
                        <View className="flex-row items-center justify-between rounded-xl border border-green-500 bg-green-50 px-4 py-3">
                          <View className="flex-1">
                            <Text className="paragraph-bold text-green-700">
                              {appliedPromo.code}
                            </Text>
                            <Text className="small-regular text-green-600">
                              {appliedPromo.description}
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={() => {
                              removePromo();
                              setShowChangePromo(false);
                            }}
                            className="p-2">
                            <Image
                              source={icons.trash}
                              className="size-5"
                              tintColor="#EF4444"
                              resizeMode="contain"
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    ) : (
                      <View>
                        <View className="flex-row gap-2">
                          <TextInput
                            value={promoInput}
                            onChangeText={(text) => {
                              setPromoInput(text.toUpperCase());
                              setPromoError('');
                            }}
                            placeholder="Enter promo code"
                            placeholderTextColor="#9CA3AF"
                            className="text-dark-100 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3"
                            autoCapitalize="characters"
                          />
                          <TouchableOpacity
                            onPress={() => {
                              const result = applyPromo(promoInput.trim());
                              if (result.success) {
                                setPromoInput('');
                                setPromoError('');
                                setShowChangePromo(false);
                              } else {
                                setPromoError(result.message);
                              }
                            }}
                            className="bg-primary items-center justify-center rounded-xl px-5">
                            <Text className="paragraph-bold text-white">Apply</Text>
                          </TouchableOpacity>
                        </View>
                        {promoError ? (
                          <Text className="small-regular mt-2 text-red-500">{promoError}</Text>
                        ) : null}

                        {/* Available Promo Codes */}
                        <Text className="small-bold text-dark-100 mb-2 mt-4">Available Codes:</Text>
                        <View className="flex-row flex-wrap gap-2">
                          {Object.values(PROMO_CODES).map((promo) => (
                            <TouchableOpacity
                              key={promo.code}
                              onPress={() => {
                                const result = applyPromo(promo.code);
                                if (result.success) {
                                  setPromoInput('');
                                  setPromoError('');
                                  setShowChangePromo(false);
                                } else {
                                  setPromoError(result.message);
                                }
                              }}
                              className="border-primary/20 bg-primary/5 rounded-lg border px-3 py-2">
                              <Text className="small-bold text-primary">{promo.code}</Text>
                              <Text className="small-regular text-gray-100">
                                {promo.discount}% OFF
                              </Text>
                            </TouchableOpacity>
                          ))}
                        </View>

                        {showChangePromo && appliedPromo && (
                          <TouchableOpacity
                            onPress={() => setShowChangePromo(false)}
                            className="mt-3 items-center">
                            <Text className="paragraph-medium text-gray-100">Cancel</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    )}
                  </View>

                  {/* Order Summary */}
                  <View className="mt-4 rounded-2xl bg-white p-5 shadow-sm shadow-black/5">
                    <Text className="h3-bold text-dark-100 mb-4">Order Summary</Text>

                    <View className="flex-between mb-3 flex-row">
                      <Text className="paragraph-medium text-gray-100">Subtotal</Text>
                      <Text className="paragraph-semibold text-dark-100">
                        ₹{totalPrice.toFixed(0)}
                      </Text>
                    </View>

                    {appliedPromo && discount > 0 && (
                      <View className="flex-between mb-3 flex-row">
                        <View className="flex-row items-center">
                          <Text className="paragraph-medium text-green-600">Discount</Text>
                          <View className="ml-2 rounded bg-green-100 px-2 py-0.5">
                            <Text className="small-bold text-green-700">
                              {appliedPromo.discount}% OFF
                            </Text>
                          </View>
                        </View>
                        <Text className="paragraph-semibold text-green-600">
                          -₹{discount.toFixed(0)}
                        </Text>
                      </View>
                    )}

                    <View className="flex-between mb-3 flex-row">
                      <Text className="paragraph-medium text-gray-100">Delivery Fee</Text>
                      <Text className="paragraph-semibold text-dark-100">
                        {deliveryFee === 0 ? 'Free' : `₹${deliveryFee.toFixed(0)}`}
                      </Text>
                    </View>

                    {deliveryFee > 0 && (
                      <View className="bg-primary/10 mb-3 rounded-lg p-2">
                        <Text className="body-medium text-primary text-center">
                          Add ₹{(200 - finalPrice).toFixed(0)} more for free delivery!
                        </Text>
                      </View>
                    )}

                    <View className="my-3 h-px bg-gray-200" />

                    <View className="flex-between flex-row">
                      <Text className="base-bold text-dark-100">Total</Text>
                      <View className="items-end">
                        {discount > 0 && (
                          <Text className="small-regular text-gray-100 line-through">
                            ₹{(totalPrice + deliveryFee).toFixed(0)}
                          </Text>
                        )}
                        <Text className="h3-bold text-primary">₹{grandTotal.toFixed(0)}</Text>
                      </View>
                    </View>

                    {discount > 0 && (
                      <View className="mt-3 rounded-lg bg-green-50 p-2">
                        <Text className="body-medium text-center text-green-700">
                          🎉 You're saving ₹{discount} on this order!
                        </Text>
                      </View>
                    )}
                  </View>
                </>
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
