import { ScrollView, TouchableOpacity, Text } from 'react-native';
import clsx from 'clsx';

interface FilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export default function Filter({ categories, selected, onSelect }: FilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingVertical: 8, gap: 10 }}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => onSelect(category)}
          className={clsx(
            'rounded-full px-5 py-2.5',
            selected === category ? 'bg-primary' : 'border border-gray-200 bg-white'
          )}
          accessibilityLabel={`Filter by ${category}`}
          accessibilityRole="button">
          <Text
            className={clsx(
              'paragraph-medium',
              selected === category ? 'text-white' : 'text-dark-100'
            )}>
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
