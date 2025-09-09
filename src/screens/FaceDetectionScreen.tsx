import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CameraCaptureModal from '../components/CameraCaptureModal'
import FaceDetection, { Face } from '@react-native-ml-kit/face-detection';

const FaceDetectionScreen = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [faces, setFaces] = useState<Face[]>([]);
  const [imageUri, setImageUri] = useState<string>('');

  const handleCaptureImage = async (imageUri: string) => {
    setImageUri(imageUri);
    console.log('Processing captured image:', imageUri);
    setFaces([]);
    const result = await FaceDetection.detect(imageUri,{
      landmarkMode: 'all',
      contourMode: 'all',
    });
    console.log('FaceDetection result:', result);
    setFaces(result);
  }
  return (
    <View style={styles.container}>
      <Text>FaceDetectionScreen</Text>
      <Pressable onPress={() => setModalVisible(true)} style={styles.button}>
        <Text style={styles.buttonText}>Open Camera Modal</Text>
      </Pressable>
      <Image source={{ uri: imageUri }} style={styles.image} />
      {
        faces.map((face, index) => (
          <View key={index} style={styles.face}>
            <Text>Face {index + 1}</Text>
          </View>
        ))
      }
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
  );  
};

export default FaceDetectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  face: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'red',
    zIndex: 1000,
  },
  image: {
    width: '100%',
    height: 100,
    resizeMode: 'contain',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000,
  },
})