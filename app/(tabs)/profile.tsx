import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { icons, images } from '@/constants';
import CustomButton from '@/components/CustomButton';
import { useAuthStore } from '@/store/auth.store';
import { signOut } from '@/lib/appwrite';

interface ProfileFieldProps {
  icon: any;
  label: string;
  value: string;
}

function ProfileField({ icon, label, value }: ProfileFieldProps) {
  return (
    <View className="profile-field">
      <View className="profile-field__icon">
        <Image source={icon} className="size-6" resizeMode="contain" tintColor="#FE8C00" />
      </View>
      <View>
        <Text className="body-regular text-gray-100">{label}</Text>
        <Text className="paragraph-semibold text-dark-100">{value}</Text>
      </View>
    </View>
  );
}

export default function Profile() {
  const { user, setUser, setIsAuthenticated, isDemoMode } = useAuthStore();

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            if (!isDemoMode) {
              await signOut();
            }
            setUser(null);
            setIsAuthenticated(false);
            router.replace('/(auth)/sign-in' as any);
          } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to logout');
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="bg-white-100 flex-1">
      <View className="flex-1 px-5 pt-5">
        <Text className="h1-bold text-dark-100 mb-6">Profile</Text>

        {/* Avatar Section */}
        <View className="mb-6 items-center rounded-2xl bg-white py-6 shadow-sm shadow-black/5">
          <View className="relative">
            <View className="border-primary/20 size-24 overflow-hidden rounded-full border-4">
              <Image
                source={user?.avatar ? { uri: user.avatar } : images.avatar}
                className="size-full"
                resizeMode="cover"
              />
            </View>
            <TouchableOpacity className="bg-primary absolute -bottom-1 -right-1 size-8 items-center justify-center rounded-full border-2 border-white">
              <Image
                source={icons.pencil}
                className="size-4"
                resizeMode="contain"
                tintColor="#fff"
              />
            </TouchableOpacity>
          </View>
          <Text className="h3-bold text-dark-100 mt-4">{user?.name || 'Guest User'}</Text>
          <Text className="paragraph-medium mt-1 text-gray-100">{user?.email || 'No email'}</Text>
          {isDemoMode && (
            <View className="bg-primary/10 mt-2 rounded-full px-3 py-1">
              <Text className="small-bold text-primary">Demo Mode</Text>
            </View>
          )}
        </View>

        {/* Profile Fields */}
        <View className="mb-6 rounded-2xl bg-white p-5 shadow-sm shadow-black/5">
          <ProfileField icon={icons.envelope} label="Email" value={user?.email || 'Not provided'} />
          <ProfileField icon={icons.phone} label="Phone" value={user?.phone || 'Not provided'} />
          <View className="profile-field mb-0">
            <View className="profile-field__icon">
              <Image
                source={icons.location}
                className="size-6"
                resizeMode="contain"
                tintColor="#FE8C00"
              />
            </View>
            <View className="flex-1">
              <Text className="body-regular text-gray-100">Address</Text>
              <Text className="paragraph-semibold text-dark-100">
                {user?.address || 'Not provided'}
              </Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <CustomButton title="Logout" onPress={handleLogout} containerStyles="bg-error" />
      </View>
    </SafeAreaView>
  );
}
