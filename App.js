import React, { useContext } from "react";
import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";

import RootNavigator from "./navigation/RootNavigator";

import AuthProvider from "./context/AuthContext";
import ThemeProvider, { ThemeContext } from "./context/ThemeContext";
import CartProvider from "./context/CartContext";

function AppContent() {
  const { darkMode } = useContext(ThemeContext);

  // navigation theme switch
  const navTheme = darkMode ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={navTheme}>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}