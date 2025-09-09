import React, { useRef, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import {
  Camera,
  CameraType,
  CaptureData,
  CameraApi,
} from 'react-native-camera-kit';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraCaptureModalProps } from '../types/modal';

const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  visible,
  onClose,
  onImageCaptured,
  onImageProcessed,
}) => {
  const [capturedImage, setCapturedImage] = useState<string>('');
  const [cameraType, setCameraType] = useState(CameraType.Back);
  const [flashMode, setFlashMode] = useState<'auto' | 'on' | 'off'>('auto');
  const [zoom, setZoom] = useState<number>(1);
  const cameraRef = useRef<CameraApi>(null);
  const isCapturing = useRef(false);

  // Reset state when modal opens/closes
  React.useEffect(() => {
    if (visible) {
      setCapturedImage('');
      setZoom(1);
    }
  }, [visible]);

  const handleCaptureImage = async () => {
    if (!cameraRef.current || isCapturing.current) return;

    try {
      isCapturing.current = true;
      const image: CaptureData = await cameraRef.current.capture();
      
      if (image && image.uri) {
        setCapturedImage(image.uri);
        onImageCaptured(image.uri);
      }
    } catch (error) {
      console.error('Error capturing image:', error);
      Alert.alert('Error', 'Failed to capture image. Please try again.');
    } finally {
      isCapturing.current = false;
    }
  };

  const handleRetakePhoto = () => {
    setCapturedImage('');
  };

  const handleProcessImage = () => {
    if (capturedImage) {
      if (onImageProcessed) {
        onImageProcessed(capturedImage);
      }
      onClose();
    }
  };

  const handleClose = () => {
    setCapturedImage('');
    onClose();
  };

  const switchCamera = () => {
    setCameraType(prev => 
      prev === CameraType.Back ? CameraType.Front : CameraType.Back
    );
  };

  const toggleFlash = () => {
    setFlashMode(prev => {
      switch (prev) {
        case 'auto': return 'on';
        case 'on': return 'off';
        case 'off': return 'auto';
        default: return 'auto';
      }
    });
  };

  const CaptureButton = ({ onPress }: { onPress: () => void }) => {
    return (
      <TouchableOpacity onPress={onPress} style={styles.captureButton}>
        <View style={styles.captureButtonInner} />
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <StatusBar hidden />
      <View style={styles.container}>
        {capturedImage ? (
          // Image Preview Mode
          <View style={styles.previewContainer}>
            <Image
              source={{ uri: capturedImage }}
              style={styles.previewImage}
              resizeMode="contain"
            />
            
            <SafeAreaView style={styles.previewControls}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={handleRetakePhoto}
              >
                <Text style={styles.controlButtonText}>Retake</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.controlButton, styles.processButton]}
                onPress={handleProcessImage}
              >
                <Text style={styles.controlButtonText}>Process Image</Text>
              </TouchableOpacity>
            </SafeAreaView>
          </View>
        ) : (
          // Camera Mode
          <>
            <SafeAreaView style={styles.topControls}>
              <TouchableOpacity
                style={styles.topButton}
                onPress={handleClose}
              >
                <Text style={styles.topButtonText}>✕</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.topButton}
                onPress={toggleFlash}
              >
                <Text style={styles.topButtonText}>
                  {flashMode === 'auto' ? '⚡' : flashMode === 'on' ? '🔆' : '🌙'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.topButton}
                onPress={switchCamera}
              >
                <Text style={styles.topButtonText}>🔄</Text>
              </TouchableOpacity>
            </SafeAreaView>

            <View style={styles.cameraContainer}>
              <Camera
                ref={cameraRef}
                style={styles.camera}
                cameraType={cameraType}
                flashMode={flashMode}
                zoom={zoom}
                maxZoom={10}
                onZoom={(e: any) => setZoom(e.nativeEvent.zoom)}
              />
            </View>

            <SafeAreaView style={styles.bottomControls}>
              <View style={styles.captureButtonContainer}>
                <CaptureButton onPress={handleCaptureImage} />
              </View>
            </SafeAreaView>
          </>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    zIndex: 1,
  },
  topButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomControls: {
    paddingBottom: 30,
  },
  captureButtonContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  previewContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  previewImage: {
    flex: 1,
    width: '100%',
  },
  previewControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  controlButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
    alignItems: 'center',
  },
  processButton: {
    backgroundColor: '#007AFF',
  },
  controlButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CameraCaptureModal;
