import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

import {
  getAuth,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";

import { Ionicons } from '@expo/vector-icons';

import { ThemeContext } from '../context/ThemeContext';

export default function ChangePasswordScreen({ navigation }) {
  const { darkMode } = useContext(ThemeContext);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const auth = getAuth();

  const handleChangePassword = async () => {
    const user = auth.currentUser;

    // 🔐 CHECK LOGIN
    if (!user) {
      return Alert.alert("Error", "User not logged in");
    }

    // 🔐 VALIDATION
    if (!currentPassword || !newPassword || !confirmPassword) {
      return Alert.alert("Error", "All fields are required");
    }

    if (newPassword !== confirmPassword) {
      return Alert.alert("Error", "Passwords do not match");
    }

    if (newPassword.length < 6) {
      return Alert.alert("Error", "Password must be at least 6 characters");
    }

    if (newPassword === currentPassword) {
      return Alert.alert("Error", "New password cannot be same as current password");
    }

    try {
      // 🔐 STEP 1: Re-authenticate
      const credential = EmailAuthProvider.credential(
        user.email,
        currentPassword
      );

      await reauthenticateWithCredential(user, credential);

      // 🔐 STEP 2: Update password
      await updatePassword(user, newPassword);

      Alert.alert("Success", "Password updated successfully 🔐");

      navigation.goBack();

    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const styles = getStyles(darkMode);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={darkMode ? "#fff" : "#2B2B2B"} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Password</Text>
        <View />
      </View>
      

      {/* CURRENT PASSWORD */}
      <View style={styles.inputBox}>
        <Ionicons name="lock-closed-outline" size={20} color="#4F46E5" />
        <TextInput
          placeholder="Current Password"
          secureTextEntry={!showCurrent}
          value={currentPassword}
          onChangeText={setCurrentPassword}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
          <Ionicons name={showCurrent ? "eye-off" : "eye"} size={20} />
        </TouchableOpacity>
      </View>

      {/* NEW PASSWORD */}
      <View style={styles.inputBox}>
        <Ionicons name="key-outline" size={20} color="#4F46E5" />
        <TextInput
          placeholder="New Password"
          secureTextEntry={!showNew}
          value={newPassword}
          onChangeText={setNewPassword}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setShowNew(!showNew)}>
          <Ionicons name={showNew ? "eye-off" : "eye"} size={20} />
        </TouchableOpacity>
      </View>

      {/* CONFIRM PASSWORD */}
      <View style={styles.inputBox}>
        <Ionicons name="shield-checkmark-outline" size={20} color="#4F46E5" />
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry={!showConfirm}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
          <Ionicons name={showConfirm ? "eye-off" : "eye"} size={20} />
        </TouchableOpacity>
      </View>

      {/* BUTTON */}
      <TouchableOpacity style={styles.btn} onPress={handleChangePassword}>
        <Text style={{ color: '#fff', fontWeight: 'bold' }}>
          Update Password
        </Text>
      </TouchableOpacity>

    </View>
  );
}

/* ================= STYLES ================= */
const getStyles = (darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: darkMode ? '#111' : '#F6F7FB',
    },

    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 20,
      color: darkMode ? '#fff' : '#000',
    },
     header: {
      paddingTop: 55,
      paddingHorizontal: 20,
      paddingBottom: 15,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "800",
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    inputBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: darkMode ? '#222' : '#fff',
      padding: 12,
      borderRadius: 10,
      marginBottom: 12,
      elevation: 2,
    },

    input: {
      flex: 1,
      marginLeft: 10,
      color: darkMode ? '#fff' : '#000',
    },

    btn: {
      backgroundColor: '#4F46E5',
      padding: 15,
      borderRadius: 10,
      alignItems: 'center',
      marginTop: 10,
    },
  });