import { View, TextInput, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { icons } from '@/constants';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = 'Search food...' }: SearchBarProps) {
  const params = useLocalSearchParams<{ query?: string }>();
  const [searchQuery, setSearchQuery] = useState(params.query || '');

  const handleSubmit = () => {
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      router.setParams({ query: searchQuery });
    }
  };

  return (
    <View className="flex-row items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm shadow-black/5">
      <Image source={icons.search} className="size-5" resizeMode="contain" tintColor="#878787" />
      <TextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={handleSubmit}
        placeholder={placeholder}
        placeholderTextColor="#878787"
        className="font-quicksand-medium text-dark-100 flex-1 text-base"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {searchQuery.length > 0 && (
        <TouchableOpacity
          onPress={() => {
            setSearchQuery('');
            if (onSearch) onSearch('');
            else router.setParams({ query: '' });
          }}
          className="p-1"
          accessibilityLabel="Clear search">
          <Image source={icons.trash} className="size-4" resizeMode="contain" tintColor="#878787" />
        </TouchableOpacity>
      )}
    </View>
  );
}
