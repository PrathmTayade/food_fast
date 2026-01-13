import {
  View,
  Text,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useState } from 'react';
import { Link, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { images } from '@/constants';
import CustomInput from '@/components/CustomInput';
import CustomButton from '@/components/CustomButton';
import { signIn, getCurrentUser } from '@/lib/appwrite';
import { useAuthStore } from '@/store/auth.store';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { setUser, setIsAuthenticated, enableDemoMode } = useAuthStore();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      await signIn(email, password);
      const user = await getCurrentUser();

      if (user) {
        setUser(user);
        setIsAuthenticated(true);
        router.replace('/(tabs)' as any);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoMode = () => {
    enableDemoMode();
    router.replace('/(tabs)' as any);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <View className="flex-1 px-6 pt-8">
            {/* Logo */}
            <View className="mb-6 items-center">
              <Image source={images.logo} className="h-16 w-40" resizeMode="contain" />
            </View>

            {/* Illustration */}
            <View className="mb-6 items-center">
              <Image source={images.loginGraphic} className="h-44 w-60" resizeMode="contain" />
            </View>

            {/* Welcome Text */}
            <Text className="font-quicksand-bold text-dark-100 mb-2 text-center text-2xl">
              Welcome Back!
            </Text>
            <Text className="font-quicksand-medium mb-6 text-center text-base text-gray-100">
              Sign in to continue ordering delicious food
            </Text>

            {/* Form */}
            <CustomInput
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <CustomInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />

            {/* Sign In Button */}
            <CustomButton
              title="Sign In"
              onPress={handleSignIn}
              isLoading={isLoading}
              containerStyles="mt-2"
            />

            {/* Demo Mode Button */}
            <TouchableOpacity
              onPress={handleDemoMode}
              className="border-primary mt-4 rounded-full border-2 py-4"
              activeOpacity={0.7}>
              <Text className="font-quicksand-bold text-primary text-center text-lg">
                Continue as Demo User
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View className="mt-6 flex-row justify-center">
              <Text className="font-quicksand-medium text-base text-gray-100">
                {"Don't have an account? "}
              </Text>
              <Link href={'/(auth)/sign-up' as any} asChild>
                <TouchableOpacity>
                  <Text className="font-quicksand-bold text-primary text-base">Sign Up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
