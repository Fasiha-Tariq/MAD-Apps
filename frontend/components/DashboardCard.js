import React from "react";
import { TextInput } from "react-native";

export default function InputField({ placeholder, onChangeText }) {
  return (
    <TextInput
      placeholder={placeholder}
      onChangeText={onChangeText}
      style={{ borderWidth: 1, margin: 10 }}
    />
  );
}