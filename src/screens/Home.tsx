import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/navigation'


const Home = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <View>
      <Text>Home</Text>
      <Pressable onPress={() => navigation.navigate('CameraScreen', { imageUri: '' })} style={styles.button}>
        <Text style={styles.buttonText}>Text Recognition</Text>
      </Pressable>
      {/* <Pressable onPress={() => navigation.navigate('CameraExample')} style={styles.button}>
        <Text style={styles.buttonText}>Camera Example</Text>
      </Pressable> */}
    </View>
  )
}

export default Home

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
})