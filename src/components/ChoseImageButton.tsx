import React, { useState } from 'react';
import {Button} from 'react-native';
import * as ImagePicker from 'react-native-image-picker';

export interface ImageDetails {
  path: string;
  height: number;
  width: number;
}

interface ChooseImageButtonProps {
  onChoose: (image: ImageDetails) => void;
}

const ChooseImageButton = ({onChoose}: ChooseImageButtonProps) => {

    const [loading, setLoading] = useState(false);

  const handlePress = async () => {
    setLoading(true);
    const imageResult = await ImagePicker.launchImageLibrary({
      mediaType: 'photo',
    });
    if (imageResult.didCancel) {
      setLoading(false);
      return;
    }       

    const asset = imageResult.assets![0];
    const currentImage = {
      path: asset.uri!,
      width: asset.width!,
      height: asset.height!,
    };

    onChoose(currentImage);
    setLoading(false);
  };

  return <Button title="Choose an Image" onPress={handlePress} disabled={loading} />
};

export default ChooseImageButton;