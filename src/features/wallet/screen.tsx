import { useState } from 'react';
import { View, Text, ActivityIndicator, Pressable, TextInput, Alert } from 'react-native';
import { useAuthStore } from '@/features/auth/store';
import { useWalletBalance } from './api';
import { QRDisplay } from './qr-display';
import { QRScanner } from './qr-scanner';

export function WalletScreen() {
  const walletAddress = useAuthStore((state) => state.walletAddress);
  const { data, isLoading } = useWalletBalance(walletAddress);
  const [showQR, setShowQR] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [sendAddress, setSendAddress] = useState('');

  const handleScan = (address: string) => {
    setSendAddress(address);
    setShowScanner(false);
    Alert.alert('Address Scanned', `Ready to send to: ${address}`);
  };

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-6">Wallet</Text>
      
      <View className="bg-blue-50 rounded-xl p-6 mb-4">
        <Text className="text-gray-600 mb-2">Balance</Text>
        {isLoading ? (
          <ActivityIndicator />
        ) : (
          <Text className="text-3xl font-bold">
            {data?.data?.summary?.balance || '0'} LSK
          </Text>
        )}
      </View>
      
      <View className="bg-gray-50 rounded-xl p-4 mb-4">
        <Text className="text-xs text-gray-500 mb-1">Address</Text>
        <Text className="text-sm font-mono">{walletAddress}</Text>
      </View>

      <Pressable onPress={() => setShowQR(true)} className="bg-green-500 p-4 rounded-xl mb-3">
        <Text className="text-white font-semibold text-center">Show QR Code</Text>
      </Pressable>

      <View className="border-t border-gray-200 pt-4 mt-2">
        <Text className="text-lg font-semibold mb-3">Send</Text>
        <View className="flex-row gap-2 mb-3">
          <TextInput
            value={sendAddress}
            onChangeText={setSendAddress}
            placeholder="Recipient address"
            className="flex-1 bg-gray-100 p-3 rounded-lg"
          />
          <Pressable onPress={() => setShowScanner(true)} className="bg-blue-500 px-4 rounded-lg justify-center">
            <Text className="text-white font-semibold">Scan</Text>
          </Pressable>
        </View>
      </View>

      <QRDisplay visible={showQR} address={walletAddress || ''} onClose={() => setShowQR(false)} />
      <QRScanner visible={showScanner} onScan={handleScan} onClose={() => setShowScanner(false)} />
    </View>
  );
}
