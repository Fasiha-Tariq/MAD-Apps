import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  Animated,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SplashScreen({ navigation }) {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const fadeValue = useRef(new Animated.Value(0)).current;
  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;
  const loading = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo pop animation
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();

    // Fade text
    Animated.timing(fadeValue, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    // Floating circles animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(float1, {
          toValue: 20,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(float1, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(float2, {
          toValue: -20,
          duration: 2500,
          useNativeDriver: true,
        }),
        Animated.timing(float2, {
          toValue: 0,
          duration: 2500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Loading animation
    Animated.loop(
      Animated.timing(loading, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      })
    ).start();

    // Navigation
    const timer = setTimeout(async () => {
      const user = await AsyncStorage.getItem("user");

      if (user) {
        navigation.replace("Main");
      } else {
        navigation.replace("Auth");
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const dotOpacity = loading.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.2, 1, 0.2],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Floating background shapes */}
      <Animated.View
        style={[styles.circle1, { transform: [{ translateY: float1 }] }]}
      />
      <Animated.View
        style={[styles.circle2, { transform: [{ translateY: float2 }] }]}
      />

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoContainer,
          { transform: [{ scale: scaleValue }] },
        ]}
      >
        <Image
          source={require("../assets/logo.jpg")}
          style={styles.logo}
        />
      </Animated.View>

      {/* Title */}
      <Animated.Text style={[styles.title, { opacity: fadeValue }]}>
        Smart Shopping
      </Animated.Text>

      <Animated.Text style={[styles.subtitle, { opacity: fadeValue }]}>
        Your Smart Shopping Experience
      </Animated.Text>

      {/* Loading indicator */}
      <View style={styles.loadingContainer}>
        <Animated.Text style={[styles.loadingDot, { opacity: dotOpacity }]}>
          ● ● ●
        </Animated.Text>
        <Text style={styles.loadingText}>Loading your experience...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6962ec",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  logoContainer: {
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: 28,
    borderRadius: 35,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },

  logo: {
    width: 130,
    height: 130,
    borderRadius: 20,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  subtitle: {
    color: "#E5E7EB",
    fontSize: 14,
    marginTop: 6,
  },

  loadingContainer: {
    marginTop: 40,
    alignItems: "center",
  },

  loadingDot: {
    color: "#fff",
    fontSize: 20,
    letterSpacing: 4,
  },

  loadingText: {
    color: "#D1D5DB",
    fontSize: 12,
    marginTop: 5,
  },

  circle1: {
    position: "absolute",
    top: -50,
    left: -40,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.1)",
  },

  circle2: {
    position: "absolute",
    bottom: -60,
    right: -40,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
});