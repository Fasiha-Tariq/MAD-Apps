import React, { useContext } from 'react';
import { View, StatusBar } from 'react-native';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

export default function ThemedScreen({ children, style, statusBarStyle }) {
  const { theme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  return (
    <View style={[styles.container, style]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      {children}
    </View>
  );
}