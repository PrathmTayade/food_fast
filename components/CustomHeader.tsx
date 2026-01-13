import { View, Text, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { icons } from '@/constants';

interface CustomHeaderProps {
  title: string;
  showBackButton?: boolean;
  showSearchIcon?: boolean;
  onSearchPress?: () => void;
  rightComponent?: React.ReactNode;
}

export default function CustomHeader({
  title,
  showBackButton = true,
  showSearchIcon = false,
  onSearchPress,
  rightComponent,
}: CustomHeaderProps) {
  return (
    <View className="custom-header">
      <View className="flex flex-row items-center gap-4">
        {showBackButton && (
          <TouchableOpacity
            onPress={() => router.back()}
            className="flex-center size-10 rounded-full bg-white shadow-md shadow-black/10"
            accessibilityLabel="Go back">
            <Image
              source={icons.arrowBack}
              className="size-5"
              resizeMode="contain"
              tintColor="#181C2E"
            />
          </TouchableOpacity>
        )}

        <Text className="h3-bold text-dark-100">{title}</Text>
      </View>

      {rightComponent}

      {showSearchIcon && (
        <TouchableOpacity
          onPress={onSearchPress}
          className="flex-center size-10 rounded-full bg-white shadow-md shadow-black/10"
          accessibilityLabel="Search">
          <Image
            source={icons.search}
            className="size-5"
            resizeMode="contain"
            tintColor="#181C2E"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}
