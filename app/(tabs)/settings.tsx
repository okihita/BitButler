import { View, Text, Pressable } from 'react-native';
import { useAuthStore } from '@/features/auth/store';
import { router } from 'expo-router';

export default function SettingsTab() {
  const { walletAddress, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <View className="flex-1 bg-white p-6">
      <View className="bg-gray-50 rounded-xl p-4 mb-4">
        <Text className="text-xs text-gray-500 mb-1">Connected Wallet</Text>
        <Text className="text-sm font-mono">{walletAddress}</Text>
      </View>

      <Pressable
        className="bg-red-600 rounded-lg py-3 active:bg-red-700"
        onPress={handleLogout}
      >
        <Text className="text-white text-center font-semibold">Disconnect Wallet</Text>
      </Pressable>
    </View>
  );
}
