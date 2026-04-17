import React, { useState } from "react";
import { View, Text, Switch, ScrollView } from "react-native";
import { GlobalStyles } from "../styles/GlobalStyles";

export default function SettingsScreen() {
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <ScrollView
      style={[
        GlobalStyles.container,
        { backgroundColor: isDark ? "#121212" : "#f4f6f9" },
      ]}
    >
      <View style={GlobalStyles.card}>
        <Text style={GlobalStyles.cardTitle}>Appearance</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 15,
          }}
        >
          <Text style={{ fontSize: 16, color: isDark ? "#fff" : "#1e293b" }}>
            Dark Mode
          </Text>
          <Switch
            value={isDark}
            onValueChange={() => setIsDark(!isDark)}
            trackColor={{ false: "#d1d5db", true: "#2563eb" }}
            thumbColor={"#fff"}
          />
        </View>

        <Text style={GlobalStyles.cardTitle}>Notifications</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 16, color: isDark ? "#fff" : "#1e293b" }}>
            Push Notifications
          </Text>
          <Switch
            value={notifications}
            onValueChange={() => setNotifications(!notifications)}
            trackColor={{ false: "#d1d5db", true: "#2563eb" }}
            thumbColor={"#fff"}
          />
        </View>
      </View>
    </ScrollView>
  );
}