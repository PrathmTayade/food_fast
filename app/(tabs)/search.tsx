import { View, Text, FlatList, ActivityIndicator, Image } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams } from 'expo-router';

import SearchBar from '@/components/SearchBar';
import Filter from '@/components/Filter';
import MenuCard from '@/components/MenuCard';
import { getMenu, getCategories } from '@/lib/appwrite';
import { MenuItem, Category } from '@/types';
import { images } from '@/constants';

export default function Search() {
  const params = useLocalSearchParams<{ query?: string; filter?: string; category?: string }>();

  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [selectedFilter, setSelectedFilter] = useState(params.filter || params.category || 'All');
  const [loading, setLoading] = useState(true);

  // Update filter when category param changes (from offers)
  useEffect(() => {
    if (params.category) {
      setSelectedFilter(params.category);
    }
  }, [params.category]);

  const fetchCategories = useCallback(async () => {
    try {
      const result = await getCategories();
      const categoryNames = result.map((cat: Category) => cat.name);
      setCategories(['All', ...categoryNames]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }, []);

  const fetchMenu = useCallback(async () => {
    setLoading(true);
    try {
      const filter = selectedFilter === 'All' ? undefined : selectedFilter;
      const result = await getMenu(filter, params.query);
      setMenu(result);
    } catch (error) {
      console.error('Error fetching menu:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedFilter, params.query]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  const handleFilterSelect = (filter: string) => {
    setSelectedFilter(filter);
  };

  const renderEmptyState = () => (
    <View className="flex-center flex-1 py-20">
      <Image source={images.emptyState} className="size-48" resizeMode="contain" />
      <Text className="h3-bold text-dark-100 mt-4">No Results Found</Text>
      <Text className="paragraph-medium mt-2 px-10 text-center text-gray-100">
        We couldn&apos;t find any food matching your search. Try a different keyword or filter.
      </Text>
    </View>
  );

  return (
    <SafeAreaView className="bg-white-100 flex-1">
      <View className="px-5 pt-5">
        <Text className="h1-bold text-dark-100 mb-4">Menu</Text>
        <SearchBar />
        <View className="mt-2">
          <Filter categories={categories} selected={selectedFilter} onSelect={handleFilterSelect} />
        </View>
      </View>

      {loading ? (
        <View className="flex-center flex-1">
          <ActivityIndicator size="large" color="#FE8C00" />
        </View>
      ) : (
        <FlatList
          data={menu}
          keyExtractor={(item) => item.$id}
          renderItem={({ item }) => <MenuCard item={item} />}
          numColumns={2}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            paddingHorizontal: 16,
          }}
          contentContainerStyle={{ paddingTop: 24, paddingBottom: 140 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyState}
        />
      )}
    </SafeAreaView>
  );
}
