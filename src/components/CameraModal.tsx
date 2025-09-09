import {Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  Camera,
  CameraType,
  CaptureData,
  CameraApi,
} from 'react-native-camera-kit';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

const CameraModal = () => {
  const [zoom, setZoom] = useState<number | undefined>(1);
  const [showImageUri, setShowImageUri] = useState<string>('');
  const [captureImages, setCaptureImages] = useState<CaptureData[]>([]);
  const [captured, setCaptured] = useState(false);
  const cameraRef = useRef<CameraApi>(null);
  const isCapturing = useRef(false);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const handleCaptureImage = (e: any) => {
    console.log(e);
  };

  const handleZoom = (e: any) => {
    console.log('zoom', e.nativeEvent.zoom);
    setZoom(e.nativeEvent.zoom);
  };

  const onCaptureImagePressed = async () => {
    if (showImageUri) {
      setShowImageUri('');
      return;
    }
    if (!cameraRef.current || isCapturing.current) return;
    let image: CaptureData = {
      path: '',
      uri: '',
      height: 0,
      width: 0,
      name: '',
    };
    try {
      isCapturing.current = true;
      image = await cameraRef.current.capture();
    } catch (e) {
      console.log('error', e);
    } finally {
      isCapturing.current = false;
    }
    if (!image) return;

    setCaptured(true);
    setCaptureImages(prev => [...prev, image]);
    console.log('image', image);
    setShowImageUri(image.uri || '');

    // console.log(`median capture time: ${median(times)}ms`);
  };

  function CaptureButton({
    onPress,
    children,
  }: {
    onPress: () => void;
    children?: React.ReactNode;
  }) {
    const w = 80;
    const brdW = 4;
    const spc = 6;
    const cInner = 'white';
    const cOuter = 'white';
    return (
      <TouchableOpacity onPress={onPress} style={{width: w, height: w}}>
        <View
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: w,
            height: w,
            borderColor: cOuter,
            borderWidth: brdW,
            borderRadius: w / 2,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: brdW + spc,
            top: brdW + spc,
            width: w - (brdW + spc) * 2,
            height: w - (brdW + spc) * 2,
            backgroundColor: cInner,
            borderRadius: (w - (brdW + spc) * 2) / 2,
          }}
        />
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
        
      {showImageUri ? (
        <>
        <Image
          source={{uri: showImageUri}}
          style={styles.cameraPreview}
          resizeMode="contain"
        />
        <Pressable onPress={() => navigation.navigate('TextRecognitionScreen', { imageUri: showImageUri })} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Process Image</Text>
        </Pressable>
        </>
      ) : (
        <>
          <Camera
            ref={cameraRef}
            style={styles.camera}
            cameraType={CameraType.Back}
            flashMode={'auto'}
            onCaptureButtonPressIn={handleCaptureImage}
            zoom={zoom}
            maxZoom={10}
            onZoom={handleZoom}
          />
          <View style={styles.captureButtonContainer}>
            <CaptureButton onPress={onCaptureImagePressed}>
              <View style={styles.textNumberContainer}>
                <Text>{captureImages.length}</Text>
              </View>
            </CaptureButton>
          </View>
        </>
      )}
    </ScrollView>
  );
};

export default CameraModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  screen: {
    height: '100%',
    backgroundColor: 'black',
  },
  topButtons: {
    margin: 10,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  topButton: {
    backgroundColor: '#222',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topButtonImg: {
    margin: 10,
    width: 24,
    height: 24,
  },
  cameraContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  cameraPreview: {
    width: '100%',
    height: '100%',
  },
  bottomButtons: {
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtnContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  backTextStyle: {
    padding: 10,
    color: 'white',
    fontSize: 20,
  },
  captureButtonContainer: {
    marginTop: -100,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textNumberContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomFactor: {
    color: '#ffffff',
  },
  thumbnailContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
   thumbnail: {
     width: 48,
     height: 48,
     borderRadius: 4,
     marginEnd: 10,
   },
   closeButton: {
     position: 'absolute',
     bottom: 50,
     left: 20,
     right: 20,
     backgroundColor: '#007AFF',
     padding: 15,
     borderRadius: 10,
     alignItems: 'center',
   },
   closeButtonText: {
     color: 'white',
     fontSize: 16,
     fontWeight: 'bold',
   },
 });
