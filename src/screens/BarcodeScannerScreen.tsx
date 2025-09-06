import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import BarcodeScanner, { Barcode } from '@react-native-ml-kit/barcode-scanning'
import ChooseImageButton, { ImageDetails } from '../components/ChoseImageButton'

const BarcodeScannerScreen = () => {
  const [result, setResult] = useState<Barcode[] | null>(null)

  const handleChooseImage = async (image: ImageDetails) => {
    setResult(null)
    const result = await BarcodeScanner.scan(image.path)
    setResult(result)
  }
  return (
    <View>
      <Text>BarcodeScannerScreen</Text>
      <ChooseImageButton onChoose={handleChooseImage} />
      {result && (
        <View>
          <Text>{result.map((barcode) => barcode.value).join(', ')}</Text>
        </View>
      )}
    </View>
  )
}

export default BarcodeScannerScreen

const styles = StyleSheet.create({})