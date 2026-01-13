import { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { BlurView } from 'expo-blur';
import { icons } from '@/constants';
import { useCartStore } from '@/store/cart.store';

interface PromoModalProps {
  visible: boolean;
  onClose: () => void;
  onBrowse: () => void;
  discount: string;
  promoCode: string;
  category?: string;
}

export default function PromoModal({
  visible,
  onClose,
  onBrowse,
  discount,
  promoCode,
  category,
}: PromoModalProps) {
  const { applyPromo } = useCartStore();
  const [copied, setCopied] = useState(false);

  const handleApplyAndBrowse = () => {
    // Apply the promo code to cart
    applyPromo(promoCode);
    onClose();
    onBrowse();
  };

  const handleCopyCode = async () => {
    await Clipboard.setStringAsync(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <BlurView intensity={20} tint="dark" className="flex-1 items-center justify-center">
        <TouchableOpacity
          className="absolute inset-0"
          activeOpacity={1}
          onPress={onClose}
        />
        
        <View className="mx-6 w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl">
          {/* Header with gradient background */}
          <View className="bg-primary items-center px-6 pb-8 pt-6">
            <View className="mb-3 rounded-full bg-white/20 p-3">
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
              className="mb-2 flex-row items-center justify-center rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 px-4 py-3"
            >
              <Text className="h3-bold text-primary tracking-widest">{promoCode}</Text>
              <View className="ml-3 rounded-lg bg-primary/10 p-1.5">
                <Image
                  source={copied ? icons.check : icons.pencil}
                  className="size-4"
                  resizeMode="contain"
                  tintColor="#FE8C00"
                />
              </View>
            </TouchableOpacity>
            <Text className="small-regular text-gray-100 mb-4 text-center">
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

            <TouchableOpacity
              onPress={onClose}
              className="items-center py-2"
              activeOpacity={0.7}>
              <Text className="paragraph-medium text-gray-100">Maybe Later</Text>
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>
    </Modal>
  );
}
