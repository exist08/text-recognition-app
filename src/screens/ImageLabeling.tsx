import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ImageLabeling, {Label} from '@react-native-ml-kit/image-labeling'
import ChooseImageButton, { ImageDetails } from '../components/ChoseImageButton'

const ImageLabelingScreen = () => {
    const [result, setResult] = useState<Label[] | null>(null)
  
  const handleChooseImage = async (image: ImageDetails) => {
    setResult(null)
    const result = await ImageLabeling.label(image.path)

    setResult(result)
    console.log(result);
  }
  
  return (
    <View>
      <Text>ImageLabeling</Text>
      <ChooseImageButton onChoose={handleChooseImage} />
      {result && (
        <View>
          <Text>{result.map((label) => label.text).join(', ')}</Text>
        </View>
      )}
    </View>
  )
}

export default ImageLabelingScreen

const styles = StyleSheet.create({})