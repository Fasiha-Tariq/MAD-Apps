import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './frontend/navigation/AppNavigator';
import { StudentProvider } from './frontend/context/StudentContext';
import { ThemeProvider } from './frontend/context/ThemeContext';
import ThemedBackground from './frontend/components/ThemedBackground';
import 'react-native-gesture-handler';
export default function App() {
  return (
    <ThemeProvider>
      <StudentProvider>
        <NavigationContainer>
          <ThemedBackground>
            <AppNavigator />
          </ThemedBackground>
        </NavigationContainer>
      </StudentProvider>
    </ThemeProvider>
  );
}