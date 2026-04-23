import React, { useState } from "react";
import {
  View,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace("Notes");
    } catch (error) {
      alert(error.message);
    }
  };

 return (
  <ImageBackground
    source={require("../assets/image.png")}
    style={{ flex: 1 }}
  >
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.overlay}
        keyboardShouldPersistTaps="handled"
      >

        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>

        {/* EMAIL */}
        <View style={styles.inputBox}>
          <Ionicons name="mail-outline" size={20} color="white" />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#585555"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.inputBox}>
          <Ionicons name="lock-closed-outline" size={20} color="white" />
          <TextInput
            placeholder="Password"
            placeholderTextColor="#585555"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={login}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.link}>
            Don't have an account? <Text style={{ fontWeight: "bold" }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  </ImageBackground>
);
}
const styles = StyleSheet.create({
  bg: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)", // dark overlay
    justifyContent: "center",
    padding: 20
  },

  title: {
    fontSize: 30,
    color: "black",
    fontWeight: "bold",
    textAlign: "center"
  },

  subtitle: {
    color: "#0000",
    textAlign: "center",
    marginBottom: 30
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.23)",
    padding: 12,
    borderRadius: 15,
    marginBottom: 15
  },

  input: {
    flex: 1,
    color: "black",
    marginLeft: 10
  },

  button: {
    backgroundColor: "#5c81bdcc",
    padding: 15,
    borderRadius: 12,
    marginTop: 10
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold"
  },

  link: {
    color: "#161616",
    textAlign: "center",
    marginTop: 20
  }
});