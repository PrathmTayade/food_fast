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
import { createUser, getCurrentUser } from '@/lib/appwrite';
import { useAuthStore } from '@/store/auth.store';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { setUser, setIsAuthenticated } = useAuthStore();

  const handleSignUp = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);

    try {
      await createUser(email, password, name);
      const user = await getCurrentUser();

      if (user) {
        setUser(user);
        setIsAuthenticated(true);
        router.replace('/(tabs)' as any);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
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

            {/* Welcome Text */}
            <Text className="font-quicksand-bold text-dark-100 mb-2 text-center text-2xl">
              Create Account
            </Text>
            <Text className="font-quicksand-medium mb-6 text-center text-base text-gray-100">
              Sign up to start ordering delicious food
            </Text>

            {/* Form */}
            <CustomInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />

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
              placeholder="Enter your password (min 8 characters)"
              secureTextEntry
            />

            {/* Sign Up Button */}
            <CustomButton
              title="Sign Up"
              onPress={handleSignUp}
              isLoading={isLoading}
              containerStyles="mt-2"
            />

            {/* Sign In Link */}
            <View className="mt-6 flex-row justify-center">
              <Text className="font-quicksand-medium text-base text-gray-100">
                Already have an account?{' '}
              </Text>
              <Link href={'/(auth)/sign-in' as any} asChild>
                <TouchableOpacity>
                  <Text className="font-quicksand-bold text-primary text-base">Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
