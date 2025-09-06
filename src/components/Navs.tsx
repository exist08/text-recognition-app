import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
const Navs = () => {
  const navigation = useNavigation<NavigationProp>();
  
  return (
    <View>
      <Text>Navs</Text>
      <Pressable
        onPress={() => navigation.navigate('TextRecognition')}
        style={styles.button}>
        <Text style={styles.buttonText}>Text Recognition</Text>
      </Pressable>
      <Pressable
        onPress={() => navigation.navigate('ImageLabeling')}
        style={styles.button}>
        <Text style={styles.buttonText}>Image Labeling</Text>
      </Pressable>
      <Pressable
        onPress={() => navigation.navigate('BarcodeScanner')}
        style={styles.button}>
        <Text style={styles.buttonText}>Barcode Scanner</Text>
      </Pressable>
      <Pressable
        onPress={() => navigation.navigate('FaceDetection')}
        style={styles.button}>
        <Text style={styles.buttonText}>Face Detection</Text>
      </Pressable>
    </View>
  );
};

export default Navs;

const styles = StyleSheet.create({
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
