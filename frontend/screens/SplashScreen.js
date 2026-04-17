import React, { useEffect } from 'react';
import { View, Text,ImageBackground, StyleSheet, Image } from 'react-native';
//import { ImageBackground } from 'react-native-web';

export default function SplashScreen({ navigation }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if navigation is still mounted
      if (navigation && navigation.replace) {
        navigation.replace('Login'); // go to login screen
      }
    }, 2000);

    // Cleanup to avoid memory leaks
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground source={require('../../assets/background.jpg')} style={{ flex:1 }}>
    <View style={styles.container}>
      <Image
        source={require('../../assets/splash.png')}
        style={styles.logo}
      />
      <Text style={styles.title}>Student Portal</Text>
      <Text style={styles.subtitle}>Welcome to your dashboard</Text>
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#050505',
  },
  subtitle: {
    fontSize: 14,
    color: '#050505',
    marginTop: 10,
  },
});