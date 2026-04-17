// frontend/screens/ContactScreen.js
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { GlobalStyles } from "../styles/GlobalStyles";

export default function ContactScreen() {
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Validate email format
  const validateEmail = (email) => {
    const regex = /\S+@\S+\.\S+/;
    return regex.test(email);
  };

  // Handle form submission
  const handleSubmit = () => {
    if (name.trim() === "" || email.trim() === "" || message.trim() === "") {
      Alert.alert("Error", "Please fill out all fields");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Error", "Please enter a valid email");
      return;
    }

    // Success message
    Alert.alert("Success", "Your message has been sent!");
    
    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  // Clear all fields
  const handleClear = () => {
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <ScrollView style={GlobalStyles.container}>
      <Text style={GlobalStyles.header}>Contact Administration</Text>

      <View style={GlobalStyles.card}>
        {/* Name Input */}
        <View style={{ flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ccc", borderRadius: 10, paddingHorizontal: 10, marginBottom: 15 }}>
          <MaterialIcons name="person" size={22} color="#415789" style={{ marginRight: 8 }} />
          <TextInput
            style={{ flex: 1, height: 45 }}
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Email Input */}
        <View style={{ flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ccc", borderRadius: 10, paddingHorizontal: 10, marginBottom: 15 }}>
          <MaterialIcons name="email" size={22} color="#415789" style={{ marginRight: 8 }} />
          <TextInput
            style={{ flex: 1, height: 45 }}
            placeholder="Email"
            keyboardType="email-address"
            inputMode="email"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Message Input */}
        <View style={{ borderWidth: 1, borderColor: "#ccc", borderRadius: 10, paddingHorizontal: 10, marginBottom: 20 }}>
          <TextInput
            style={{ height: 100, textAlignVertical: "top", paddingVertical: 10 }}
            placeholder="Your message..."
            multiline={true}
            numberOfLines={5}
            value={message}
            onChangeText={setMessage}
          />
        </View>

        {/* Buttons */}
        <TouchableOpacity style={GlobalStyles.button} onPress={handleSubmit}>
          <Text style={GlobalStyles.buttonText}>Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[GlobalStyles.button, { backgroundColor: "#888" }]} onPress={handleClear}>
          <Text style={GlobalStyles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}