import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Switch,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import CustomButton from "../components/CustomButton";

import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

export default function SettingsScreen({ navigation }) {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const { logout } = useContext(AuthContext);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalContent, setModalContent] = useState("");

  const styles = getStyles(darkMode);

  const handleLogout = async () => {
    await logout();
    navigation.replace("Auth");
  };

  // ================= OPEN MODAL =================
  const openModal = (title, content) => {
    setModalTitle(title);
    setModalContent(content);
    setModalVisible(true);
  };

  // ================= SETTINGS ITEM =================
  const SettingItem = ({ icon, title, onPress }) => (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Ionicons
        name={icon}
        size={22}
        color={darkMode ? "#fff" : "#4F46E5"}
      />

      <Text style={styles.itemText}>{title}</Text>

      <Ionicons
        name="chevron-forward"
        size={18}
        color={darkMode ? "#aaa" : "#999"}
      />
    </TouchableOpacity>
  );

  return (
    <>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* APPEARANCE */}
        <View style={styles.card}>
          <Text style={styles.heading}>Appearance</Text>

          <View style={styles.themeRow}>
            <Text style={styles.label}>Dark Mode</Text>
            <Switch value={darkMode} onValueChange={toggleTheme} />
          </View>
        </View>

        {/* SHOPPING */}
        <View style={styles.card}>
          <Text style={styles.heading}>Shopping</Text>

          <SettingItem
            icon="cart-outline"
            title="My Cart"
            onPress={() => navigation.navigate("Cart")}
          />

          <SettingItem
            icon="card-outline"
            title="Checkout"
            onPress={() => navigation.navigate("Checkout")}
          />

          <SettingItem
            icon="receipt-outline"
            title="My Orders"
            onPress={() => navigation.navigate("OrdersScreen")}
          />
        </View>

        {/* ACCOUNT */}
        <View style={styles.card}>
          <Text style={styles.heading}>Account</Text>

          <SettingItem
            icon="lock-closed-outline"
            title="Change Password"
            onPress={() => navigation.navigate("ChangePassword")}
          />
        </View>

        {/* SUPPORT & INFORMATION */}
        <View style={styles.card}>
          <Text style={styles.heading}>Support & Information</Text>

          <SettingItem
            icon="refresh-outline"
            title="Returns & Refunds"
            onPress={() =>
              openModal(
                "Returns & Refunds",
                "Products can be returned within 7 days of delivery if unused and in original packaging. Refunds are processed within 5–7 business days."
              )
            }
          />

          <SettingItem
            icon="car-outline"
            title="Shipping Policy"
            onPress={() =>
              openModal(
                "Shipping Policy",
                "Standard delivery takes 2–5 business days. Shipping charges vary by location. Free shipping may apply on selected promotions."
              )
            }
          />

          <SettingItem
            icon="help-circle-outline"
            title="Help Center"
            onPress={() =>
              openModal(
                "Help Center",
                "Need assistance? Contact our support team for order issues, payment help, and technical support."
              )
            }
          />

          <SettingItem
            icon="call-outline"
            title="Contact Support"
            onPress={() =>
              openModal(
                "Contact Support",
                "Email: support@yourstore.com\nPhone: +92 300 1234567\nAvailable Mon–Sat, 9AM–8PM."
              )
            }
          />

          <SettingItem
            icon="information-circle-outline"
            title="About Us"
            onPress={() =>
              openModal(
                "About Us",
                "We provide premium fashion, fragrances, and sale products with secure payments and nationwide delivery."
              )
            }
          />

          <SettingItem
            icon="document-text-outline"
            title="Terms & Conditions"
            onPress={() =>
              openModal(
                "Terms & Conditions",
                "By using this app, users agree to payment policies, shipping rules, and product purchase regulations."
              )
            }
          />

          <SettingItem
            icon="shield-checkmark-outline"
            title="Privacy Policy"
            onPress={() =>
              openModal(
                "Privacy Policy",
                "Your personal information is securely stored and never shared without consent."
              )
            }
          />

          {/* APP VERSION */}
          <TouchableOpacity
            style={styles.versionRow}
            onPress={() =>
              openModal(
                "App Version",
                "Smart Shopping App\nVersion: 1.0.0\nDeveloped with React Native & Firebase."
              )
            }
          >
            <Ionicons
              name="phone-portrait-outline"
              size={20}
              color={darkMode ? "#fff" : "#4F46E5"}
            />

            <Text style={styles.versionText}>
              App Version 1.0.0
            </Text>
          </TouchableOpacity>
        </View>

        {/* LOGOUT */}
        <View style={styles.logoutBox}>
          <CustomButton title="Logout" onPress={handleLogout} />
        </View>
      </ScrollView>

      {/* ================= MODAL ================= */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{modalTitle}</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.modalContent}>{modalContent}</Text>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ================= STYLES ================= */
const getStyles = (darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkMode ? "#111" : "#F6F7FB",
      padding: 15,
    },

    card: {
      backgroundColor: darkMode ? "#1E1E1E" : "#fff",
      padding: 18,
      borderRadius: 18,
      marginBottom: 18,
      elevation: 3,
    },

    heading: {
      fontSize: 17,
      fontWeight: "800",
      marginBottom: 12,
      color: darkMode ? "#fff" : "#111827",
    },

    themeRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    label: {
      fontSize: 15,
      fontWeight: "600",
      color: darkMode ? "#fff" : "#000",
    },

    item: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: darkMode ? "#333" : "#E5E7EB",
    },

    itemText: {
      flex: 1,
      marginLeft: 12,
      fontSize: 15,
      fontWeight: "600",
      color: darkMode ? "#fff" : "#111",
    },

    versionRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: 15,
    },

    versionText: {
      marginLeft: 12,
      fontSize: 14,
      fontWeight: "600",
      color: darkMode ? "#fff" : "#111827",
    },

    logoutBox: {
      marginBottom: 30,
    },

    // ================= MODAL =================
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },

    modalBox: {
      width: "88%",
      maxHeight: "75%",
      backgroundColor: darkMode ? "#1E1E1E" : "#fff",
      borderRadius: 22,
      padding: 22,
    },

    modalTitle: {
      fontSize: 20,
      fontWeight: "800",
      marginBottom: 15,
      color: darkMode ? "#fff" : "#111827",
      textAlign: "center",
    },

    modalContent: {
      fontSize: 15,
      lineHeight: 24,
      color: darkMode ? "#ddd" : "#374151",
    },

    closeBtn: {
      marginTop: 20,
      backgroundColor: "#4F46E5",
      paddingVertical: 14,
      borderRadius: 14,
      alignItems: "center",
    },

    closeText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 15,
    },
  });