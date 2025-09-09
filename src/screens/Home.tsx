import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/navigation'


const Home = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Pressable onPress={() => navigation.navigate('TextRecognitionScreen', { imageUri: '' })} style={styles.button}>
        <Text style={styles.buttonText}>Text Recognition</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('ImageLabeling')} style={styles.button}>
        <Text style={styles.buttonText}>Image Labeling</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('BarcodeScanner')} style={styles.button}>
        <Text style={styles.buttonText}>Barcode Scanning</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('FaceDetection')} style={styles.button}>
        <Text style={styles.buttonText}>Face Detection</Text>
      </Pressable>
    </View>
  )
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 10,
  },
  button: {
    padding: 10,
    backgroundColor: 'blue',
    borderRadius: 5,
    margin: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});