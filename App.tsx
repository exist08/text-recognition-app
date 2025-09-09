import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './src/screens/Home'
import 'react-native-gesture-handler'
import 'react-native-reanimated'
import FaceDetectionScreen from './src/screens/FaceDetectionScreen'
import BarcodeScannerScreen from './src/screens/BarcodeScannerScreen'
import ImageLabeling from './src/screens/ImageLabeling'
import CameraExample from './src/components/CaptureImageButton'
import CameraModal from './src/components/CameraModal'
import TextRecognitionScreen from './src/screens/TextRecognitionScreen'

const Stack = createNativeStackNavigator()

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="TextRecognitionScreen" component={TextRecognitionScreen} />
          <Stack.Screen name="ImageLabeling" component={ImageLabeling} />
          <Stack.Screen name="BarcodeScanner" component={BarcodeScannerScreen} />
          <Stack.Screen name="FaceDetection" component={FaceDetectionScreen} />
          <Stack.Screen name="CameraModal" component={CameraModal} />
          {/* <Stack.Screen name="CameraExample" component={CameraExample} /> */}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  )
}

export default App

const styles = StyleSheet.create({})