import React, { useContext } from 'react';
import { ImageBackground } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';

export default function ThemedBackground({ children }) {
  const { theme } = useContext(ThemeContext);

  return (
    <ImageBackground
      source={
        theme === 'dark'
          ? require('../../assets/bg_dark.jpg')
          : require('../../assets/bg_light.jpg')
      }
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
}