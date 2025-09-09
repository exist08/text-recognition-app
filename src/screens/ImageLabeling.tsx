import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ImageLabeling, {Label} from '@react-native-ml-kit/image-labeling'
import ChooseImageButton, { ImageDetails } from '../components/ChoseImageButton'
import CameraCaptureModal from '../components/CameraCaptureModal'

const ImageLabelingScreen = () => {
    const [result, setResult] = useState<Label[] | null>(null)
    const [modalVisible, setModalVisible] = useState(false)
  const handleChooseImage = async (image: ImageDetails) => {
    setResult(null)
    const result = await ImageLabeling.label(image.path)

    setResult(result)
    console.log(result);
  }
  const handleCaptureImage = async (imageUri: string) => {
    console.log('Processing captured image:', imageUri);
    setResult(null);
    const result = await ImageLabeling.label(imageUri);
    setResult(result);
    console.table(result);
  }
  return (
    <View style={styles.container}>
      <Text>ImageLabeling</Text>
      <ChooseImageButton onChoose={handleChooseImage} />
      <Pressable onPress={() => setModalVisible(true)} style={styles.button}>
        <Text style={styles.buttonText}>Open Camera Modal</Text>
      </Pressable>
      {result && (
        <View>
          <Text>{result.map((label) => label.text).join(', ')}</Text>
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
}

export default ImageLabelingScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    margin: 10,
  },
  buttonText: {
    color: 'white',
  },
})