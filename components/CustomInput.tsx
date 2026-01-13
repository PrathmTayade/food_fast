import { View, Text, TextInput, TextInputProps } from 'react-native';
import { useState } from 'react';
import clsx from 'clsx';

interface CustomInputProps extends TextInputProps {
  label: string;
  containerStyles?: string;
}

export default function CustomInput({ label, containerStyles, ...props }: CustomInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={clsx('mb-5 w-full', containerStyles)}>
      <Text className="font-quicksand-medium mb-2 text-sm text-gray-100">{label}</Text>
      <TextInput
        className={clsx(
          'font-quicksand-semibold text-dark-100 w-full rounded-xl border-2 bg-white p-4 text-base',
          isFocused ? 'border-primary' : 'border-gray-200'
        )}
        placeholderTextColor="#878787"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </View>
  );
}
