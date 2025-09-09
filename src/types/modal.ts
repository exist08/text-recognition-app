export interface CameraCaptureModalProps {
  visible: boolean;
  onClose: () => void;
  onImageCaptured: (imageUri: string) => void;
  onImageProcessed?: (imageUri: string) => void;
}

export interface CapturedImageData {
  uri: string;
  path: string;
  width: number;
  height: number;
  name: string;
}
