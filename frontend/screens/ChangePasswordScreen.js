import React, { useState, useContext } from 'react';
import {
  ImageBackground,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Alert
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import { ThemeContext } from '../context/ThemeContext';
import { StudentContext } from '../context/StudentContext';
import { globalStyles } from '../styles/globalStyles';

export default function ChangePasswordScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const { student, setStudent } = useContext(StudentContext);
  const styles = globalStyles(theme);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // ---------------- VALIDATION ----------------
  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      return Alert.alert('Error', 'All fields are required');
    }

    if (currentPassword !== student.password) {
      return Alert.alert('Error', 'Current password is incorrect');
    }

    if (newPassword.length < 6) {
      return Alert.alert('Weak Password', 'Password must be at least 6 characters');
    }

    if (newPassword !== confirmPassword) {
      return Alert.alert('Error', 'Passwords do not match');
    }

    try {
      const updatedUser = { ...student, password: newPassword };
      setStudent(updatedUser);

      const users = JSON.parse(await AsyncStorage.getItem('users')) || [];
      const index = users.findIndex(u => u.email === student.email);

      if (index !== -1) users[index] = updatedUser;

      await AsyncStorage.setItem('users', JSON.stringify(users));
      await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUser));

      Alert.alert('Success', 'Password updated successfully 🔐');
      navigation.goBack();

    } catch (error) {
      Alert.alert('Error', 'Something went wrong');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/background.jpg')}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />

      <View style={{
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: theme === 'dark'
          ? 'rgba(0,0,0,0.9)'
          : 'rgba(255,255,255,0.2)'
      }}>

        {/* CARD */}
        <View style={{
          padding: 20,
          borderRadius: 20,
          backgroundColor: theme === 'dark' ? '#1e1e1e' : '#fff',
          elevation: 6
        }}>

          {/* HEADER */}
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 20,
            color: theme === 'dark' ? '#fff' : '#000',
            textAlign: 'center'
          }}>
            Change Password 🔐
          </Text>

          {/* CURRENT PASSWORD */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 15,
            borderRadius: 12,
            backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f1f1f1',
            paddingHorizontal: 10
          }}>
            <Ionicons name="lock-closed-outline" size={20} color="#4e73df" />
            <TextInput
              placeholder="Current Password"
              placeholderTextColor="#888"
              secureTextEntry={!showCurrent}
              value={currentPassword}
              onChangeText={setCurrentPassword}
              style={{ flex: 1, padding: 12 }}
            />
            <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)}>
              <Ionicons name={showCurrent ? 'eye-off' : 'eye'} size={20} color="#888" />
            </TouchableOpacity>
          </View>

          {/* NEW PASSWORD */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 15,
            borderRadius: 12,
            backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f1f1f1',
            paddingHorizontal: 10
          }}>
            <Ionicons name="key-outline" size={20} color="#1cc88a" />
            <TextInput
              placeholder="New Password"
              placeholderTextColor="#888"
              secureTextEntry={!showNew}
              value={newPassword}
              onChangeText={setNewPassword}
              style={{ flex: 1, padding: 12 }}
            />
            <TouchableOpacity onPress={() => setShowNew(!showNew)}>
              <Ionicons name={showNew ? 'eye-off' : 'eye'} size={20} color="#888" />
            </TouchableOpacity>
          </View>

          {/* CONFIRM PASSWORD */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
            borderRadius: 12,
            backgroundColor: theme === 'dark' ? '#2a2a2a' : '#f1f1f1',
            paddingHorizontal: 10
          }}>
            <Ionicons name="shield-checkmark-outline" size={20} color="#f6c23e" />
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="#888"
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              style={{ flex: 1, padding: 12 }}
            />
            <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
              <Ionicons name={showConfirm ? 'eye-off' : 'eye'} size={20} color="#888" />
            </TouchableOpacity>
          </View>

          {/* BUTTON */}
          <TouchableOpacity
            onPress={handleChangePassword}
            style={{
              backgroundColor: '#4e73df',
              padding: 14,
              borderRadius: 12,
              alignItems: 'center'
            }}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
              Update Password
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </ImageBackground>
  );
}