import { Redirect, Tabs } from 'expo-router';
import { View, Image, ActivityIndicator, Text } from 'react-native';
import { useAuthStore } from '@/store/auth.store';
import { useCartStore } from '@/store/cart.store';
import { icons } from '@/constants';

interface TabIconProps {
  icon: any;
  focused: boolean;
  badge?: number;
}

function TabIcon({ icon, focused, badge }: TabIconProps) {
  return (
    <View className="tab-icon">
      <View>
        <Image
          source={icon}
          className="size-6"
          resizeMode="contain"
          tintColor={focused ? '#FE8C00' : '#878787'}
        />
        {badge && badge > 0 ? (
          <View className="bg-primary absolute -right-3 -top-2 h-[18px] min-w-[18px] items-center justify-center rounded-full px-1">
            <Text className="text-[10px] font-bold text-white">{badge > 99 ? '99+' : badge}</Text>
          </View>
        ) : null}
      </View>
      {focused && <View className="bg-primary mt-1 size-1.5 rounded-full" />}
    </View>
  );
}

export default function TabsLayout() {
  const { isAuthenticated, isLoading } = useAuthStore();
  const cartItemCount = useCartStore((state) => state.getTotalItems());

  if (isLoading) {
    return (
      <View className="flex-center bg-white-100 flex-1">
        <ActivityIndicator size="large" color="#FE8C00" />
      </View>
    );
  }

  // If not authenticated, redirect to sign-in
  if (!isAuthenticated) {
    return <Redirect href={'/(auth)/sign-in' as any} />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 40,
          left: 20,
          right: 20,
          height: 70,
          borderRadius: 50,
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          borderTopWidth: 0,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon icon={icons.home} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused }) => <TabIcon icon={icons.search} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.bag} focused={focused} badge={cartItemCount} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon icon={icons.person} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
