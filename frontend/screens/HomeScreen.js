import React from "react";
import { View, Text, TouchableOpacity, ImageBackground, ScrollView } from "react-native";
import { GlobalStyles } from "../styles/GlobalStyles";

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require("../../assets/image1.png")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: "rgba(0,0,0,0.4)",
          padding: 20,
        }}
      >
        {/* Top Title */}
        <Text
          style={[
            GlobalStyles.header,
            {
              color: "#fff",
              textAlign: "center",
              marginTop: 20,
              marginBottom: 15,
            },
          ]}
        >
          Student Dashboard
        </Text>

        {/* Dashboard Cards */}
        <View style={{ gap: 6 }}>
          <TouchableOpacity
            style={GlobalStyles.button}
            onPress={() => navigation.navigate("Profile")}
          >
            <Text style={GlobalStyles.buttonText}>👤 Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={GlobalStyles.button}
            onPress={() => navigation.navigate("Settings")}
          >
            <Text style={GlobalStyles.buttonText}>⚙️ Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={GlobalStyles.button}
            onPress={() => navigation.navigate("Contact")}
          >
            <Text style={GlobalStyles.buttonText}>📞 Contact</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}