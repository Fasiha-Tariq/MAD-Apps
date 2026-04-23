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
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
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

          <Text style={styles.title}>Create Account 🚀</Text>
          <Text style={styles.subtitle}>Sign up to get started</Text>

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

          {/* SIGNUP BUTTON */}
          <TouchableOpacity style={styles.button} onPress={signup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* SWITCH */}
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.link}>
              Already have an account?{" "}
              <Text style={{ fontWeight: "bold" }}>Login</Text>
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
    backgroundColor: "rgba(0,0,0,0.1)", // same as login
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
    backgroundColor: "#5c81bdcc", // same as login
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