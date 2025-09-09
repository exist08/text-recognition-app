import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import BarcodeScanner, { Barcode } from '@react-native-ml-kit/barcode-scanning'
import ChooseImageButton, { ImageDetails } from '../components/ChoseImageButton'
import CameraCaptureModal from '../components/CameraCaptureModal'

const BarcodeScannerScreen = () => {
  const [result, setResult] = useState<Barcode[] | null>(null)
  const [modalVisible, setModalVisible] = useState(false)
  const handleChooseImage = async (image: ImageDetails) => {
    setResult(null)
    const result = await BarcodeScanner.scan(image.path)
    setResult(result)
  }
  const handleCaptureImage = async (imageUri: string) => {
    console.log('Processing captured image:', imageUri);
    setResult(null);
    const result = await BarcodeScanner.scan(imageUri);
    console.log("BarcodeScanner result:", result);
    setResult(result);
  }
  return (
    <View style={styles.container}>
      <Text>BarcodeScannerScreen</Text>
      <ChooseImageButton onChoose={handleChooseImage} />
      <Pressable onPress={() => setModalVisible(true)} style={styles.button}>
        <Text style={styles.buttonText}>Open Camera Modal</Text>
      </Pressable>
      {result && (
        <View>
          <Text>{result.map((barcode) => barcode.value).join(', ')}</Text>
        </View>
      )}
      <CameraCaptureModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onImageCaptured={uri => handleCaptureImage(uri)}
        onImageProcessed={uri => {
          // Handle processed image
          setModalVisible(false); // Modal closes automatically
        }}
      />
    </View>
  )
};

export default BarcodeScannerScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    margin: 10,
  },
  buttonText: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    color: 'white',
  },
})