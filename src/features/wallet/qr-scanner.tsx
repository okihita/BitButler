import { useState } from 'react';
import { View, Text, Modal, Pressable, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

interface QRScannerProps {
  visible: boolean;
  onScan: (address: string) => void;
  onClose: () => void;
}

export function QRScanner({ visible, onScan, onClose }: QRScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <Modal visible={visible} transparent animationType="slide">
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-2xl p-6 m-4">
            <Text className="text-lg mb-4">Camera permission required</Text>
            <Pressable onPress={requestPermission} className="bg-blue-500 px-6 py-3 rounded-lg mb-2">
              <Text className="text-white font-semibold text-center">Grant Permission</Text>
            </Pressable>
            <Pressable onPress={onClose} className="bg-gray-200 px-6 py-3 rounded-lg">
              <Text className="text-gray-700 font-semibold text-center">Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    onScan(data);
    setTimeout(() => setScanned(false), 2000);
  };

  return (
    <Modal visible={visible} animationType="slide">
      <View style={StyleSheet.absoluteFill}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        />
        <View className="absolute bottom-0 left-0 right-0 p-6 bg-black/70">
          <Text className="text-white text-center mb-4">Scan QR Code</Text>
          <Pressable onPress={onClose} className="bg-white px-6 py-3 rounded-lg">
            <Text className="text-black font-semibold text-center">Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
