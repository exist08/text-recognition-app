import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import ChooseImageButton, {
  ImageDetails,
} from '../components/ChoseImageButton.tsx';
import TextRecognition, {
  TextRecognitionResult,
} from '@react-native-ml-kit/text-recognition';
import CaptureImageButton from '../components/CaptureImageButton.tsx';
import {Camera, CameraType} from 'react-native-camera-kit';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation.ts';
import CameraCaptureModal from '../components/CameraCaptureModal.tsx';

type CameraScreenRouteProp = RouteProp<
  RootStackParamList,
  'TextRecognitionScreen'
>;

const TextRecognitionScreen = () => {
  const [result, setResult] = useState<TextRecognitionResult | null>(null);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<CameraScreenRouteProp>();
  const [modalVisible, setModalVisible] = useState(false);
  const handleChooseImage = async (image: ImageDetails) => {
    setResult(null);
    const result = await TextRecognition.recognize(image.path);

    setResult(result);
    console.log(result);
  };

  const handleCaptureImage = async (imageUri: string) => {
    console.log('Processing captured image:', imageUri);
    setResult(null);
    try {
      const result = await TextRecognition.recognize(imageUri);
      setResult(result);
      console.log('Text recognition result:', result.text);
    } catch (error) {
      console.error('Error recognizing text:', error);
    }
  };

  // Effect to handle imageUri from navigation params
  useEffect(() => {
    if (route.params?.imageUri) {
      handleCaptureImage(route.params.imageUri);
    }
  }, [route.params?.imageUri]);

  return (
    <View style={styles.container}>
      <Text>TextRecognitionScreen</Text>
      <ChooseImageButton onChoose={handleChooseImage} />
      <Pressable onPress={() => setModalVisible(true)} style={styles.button}>
        <Text style={styles.buttonText}>Open Camera Modal</Text>
      </Pressable>
      {result && (
        <View>
          <Text>{result.text}</Text>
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
  );
};

export default TextRecognitionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  button: {
    padding: 10,
    backgroundColor: 'blue',
    borderRadius: 5,
    margin: 10,
  },
  buttonText: {
    color: 'white',
  },
});
