import { View, Text, TextInput, Pressable } from 'react-native';
import { useState } from 'react';
import { useAuthStore } from './store';
import { router } from 'expo-router';

export function AuthScreen() {
  const [address, setAddress] = useState('');
  const login = useAuthStore((state) => state.login);

  const handleLogin = () => {
    if (address.trim()) {
      login(address.trim());
      router.replace('/(tabs)');
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-3xl font-bold mb-2">BitButler</Text>
      <Text className="text-gray-600 mb-8">Your crypto assistant on Lisk</Text>
      
      <TextInput
        className="border border-gray-300 rounded-lg px-4 py-3 mb-4"
        placeholder="Enter Lisk wallet address"
        value={address}
        onChangeText={setAddress}
        autoCapitalize="none"
      />
      
      <Pressable 
        className="bg-blue-600 rounded-lg py-3 active:bg-blue-700"
        onPress={handleLogin}
      >
        <Text className="text-white text-center font-semibold">Connect Wallet</Text>
      </Pressable>
    </View>
  );
}
