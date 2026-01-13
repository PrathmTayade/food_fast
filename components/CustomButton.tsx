import { TouchableOpacity, Text, ActivityIndicator, GestureResponderEvent } from 'react-native';
import clsx from 'clsx';

interface CustomButtonProps {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  containerStyles?: string;
  textStyles?: string;
  isLoading?: boolean;
  disabled?: boolean;
}

export default function CustomButton({
  title,
  onPress,
  containerStyles,
  textStyles,
  isLoading = false,
  disabled = false,
}: CustomButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLoading || disabled}
      className={clsx(
        'bg-primary w-full flex-row items-center justify-center rounded-full py-4',
        (isLoading || disabled) && 'opacity-50',
        containerStyles
      )}
      accessibilityLabel={title}
      accessibilityRole="button"
      activeOpacity={0.8}>
      {isLoading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text className={clsx('font-quicksand-bold text-lg text-white', textStyles)}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}
