import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import CameraCaptureModal from './CameraCaptureModal';

const CameraCaptureModalExample: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [capturedImageUri, setCapturedImageUri] = useState<string>('');

  const handleOpenCamera = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleImageCaptured = (imageUri: string) => {
    console.log('Image captured:', imageUri);
    setCapturedImageUri(imageUri);
  };

  const handleImageProcessed = (imageUri: string) => {
    console.log('Image processed:', imageUri);
    Alert.alert('Success', 'Image has been processed successfully!');
    // Here you can navigate to another screen or perform any other action
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Camera Capture Modal Example</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={handleOpenCamera}
      >
        <Text style={styles.buttonText}>Open Camera</Text>
      </TouchableOpacity>

      {capturedImageUri ? (
        <Text style={styles.infoText}>
          Last captured image: {capturedImageUri.substring(0, 50)}...
        </Text>
      ) : null}

      <CameraCaptureModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onImageCaptured={handleImageCaptured}
        onImageProcessed={handleImageProcessed}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default CameraCaptureModalExample;
