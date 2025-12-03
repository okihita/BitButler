import { View, Text, Modal, Pressable } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

interface QRDisplayProps {
  visible: boolean;
  address: string;
  onClose: () => void;
}

export function QRDisplay({ visible, address, onClose }: QRDisplayProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 bg-black/50 justify-center items-center">
        <View className="bg-white rounded-2xl p-6 m-4 items-center">
          <Text className="text-xl font-bold mb-4">Receive Address</Text>
          <View className="bg-white p-4 rounded-xl">
            <QRCode value={address} size={200} />
          </View>
          <Text className="text-xs text-gray-600 mt-4 text-center font-mono">
            {address}
          </Text>
          <Pressable onPress={onClose} className="mt-6 bg-blue-500 px-8 py-3 rounded-lg">
            <Text className="text-white font-semibold">Close</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
