import { useEffect } from 'react';
import { Platform } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';

export function useScreenSecurity() {
  useEffect(() => {
    const enableScreenProtection = async () => {
      if (Platform.OS !== 'web') {
        try {
          // Prevent screenshots and screen recording
          await ScreenCapture.preventScreenCaptureAsync();
          console.log('Screen capture protection enabled');
        } catch (error) {
          console.warn('Could not enable screen capture protection:', error);
        }
      }
    };

    const disableScreenProtection = async () => {
      if (Platform.OS !== 'web') {
        try {
          await ScreenCapture.allowScreenCaptureAsync();
          console.log('Screen capture protection disabled');
        } catch (error) {
          console.warn('Could not disable screen capture protection:', error);
        }
      }
    };

    // Enable protection when component mounts
    enableScreenProtection();

    // Cleanup: disable protection when component unmounts
    return () => {
      disableScreenProtection();
    };
  }, []);
}