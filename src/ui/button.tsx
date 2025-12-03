import { Pressable, Text } from 'react-native';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary';
}

export function Button({ onPress, title, variant = 'primary' }: ButtonProps) {
  return (
    <Pressable
      className={`rounded-lg py-3 px-6 ${
        variant === 'primary' ? 'bg-blue-600 active:bg-blue-700' : 'bg-gray-200 active:bg-gray-300'
      }`}
      onPress={onPress}
    >
      <Text className={`text-center font-semibold ${
        variant === 'primary' ? 'text-white' : 'text-gray-900'
      }`}>
        {title}
      </Text>
    </Pressable>
  );
}
