import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import NotesScreen from "../screens/NotesScreen";
import MovieScreen from "../screens/MovieScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    
    <Stack.Navigator initialRouteName="Login"
    screenOptions={{
        headerStyle: {
          backgroundColor: "#9c6d87cb"   // 🎨 NAV BAR COLOR
        },
        headerTintColor: "black",       // text + icons white
        headerTitleStyle: {
          fontWeight: "bold"
        }
      }}
    
    >

      {/* 🔐 Auth Screens (NO HEADER) */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Signup"
        component={SignupScreen}
        options={{ headerShown: false }}
      />

      {/* 📱 App Screens (WITH HEADER) */}
      <Stack.Screen
        name="Notes"
        component={NotesScreen}
        options={{ title: "My Notes" }}
      />

      <Stack.Screen
        name="Movies"
        component={MovieScreen}
        options={{ title: "Movies" }}
      />

    </Stack.Navigator>
  );
}