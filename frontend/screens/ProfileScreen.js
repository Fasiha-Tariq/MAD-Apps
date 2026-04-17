import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { GlobalStyles } from "../styles/GlobalStyles";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleClear = () => {
    setName("");
    setAge("");
  };

  return (
    <ScrollView style={GlobalStyles.container}>
      <Text style={GlobalStyles.header}>Student Profile</Text>

      <View style={GlobalStyles.card}>
        {/* Online Image */}
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
          }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            alignSelf: "center",
            marginBottom: 20,
          }}
        />

        {/* Name */}
        <Text style={GlobalStyles.label}>Full Name</Text>
        <TextInput
          style={GlobalStyles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

        {/* Age */}
        <Text style={GlobalStyles.label}>Age</Text>
        <TextInput
          style={GlobalStyles.input}
          placeholder="Enter your age"
          keyboardType="numeric"
          inputMode="numeric"
          value={age}
          onChangeText={setAge}
        />

        {/* Clear Button */}
        <TouchableOpacity
          style={GlobalStyles.button}
          onPress={handleClear}
        >
          <Text style={GlobalStyles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {/* LIVE DATA DISPLAY (Always Visible) */}
      <View style={GlobalStyles.card}>
        <Text style={GlobalStyles.cardTitle}>Live Preview</Text>
        <Text>Name: {name}</Text>
        <Text>Age: {age}</Text>
      </View>

    </ScrollView>
  );
}