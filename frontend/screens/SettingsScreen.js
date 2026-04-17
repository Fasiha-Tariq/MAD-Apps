import React, { useContext, useEffect, useState } from 'react';
import {
  ImageBackground,
  View,
  Text,
  TouchableOpacity,
  Switch,
  Alert,
  StatusBar,
  Share,
  Linking,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Modal
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

export default function SettingsScreen({ navigation }) {
  const { student, setStudent } = useContext(StudentContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const appVersion = 'v1.0.0';

  useEffect(() => {
    StatusBar.setBarStyle(theme === 'dark' ? 'light-content' : 'dark-content');
  }, [theme]);

  // ---------------- ACTIONS ----------------

  const handleLogout = async () => {
    await AsyncStorage.removeItem('currentUser');
    setStudent(null);
  };

  const handleResetData = () => {
    Alert.alert('Confirm', 'Delete all data?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.clear();
          setStudent(null);
        },
      },
    ]);
  };

  const handleBackup = async () => {
    const data = await AsyncStorage.getItem('users');
    if (!data) return Alert.alert('No data to backup');
    await Share.share({ message: data });
  };

  const handleFeedback = () => {
    Linking.openURL('mailto:support@student.com')
      .catch(() => Alert.alert('Error', 'Mail app not found'));
  };

  const handleChangePassword = () => {
    navigation.navigate('ChangePassword');
  };

  const handleTwoFactorToggle = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    Alert.alert(
      'Two-Factor Authentication',
      !twoFactorEnabled
        ? 'Enabled for extra security 🔐'
        : 'Disabled'
    );
  };

  // ---------------- UI COMPONENT ----------------

  const SettingItem = ({ icon, title, onPress, right }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 0.5,
        borderColor: theme === 'dark' ? '#333' : '#ddd'
      }}
    >
      <Ionicons name={icon} size={22} color="#4e73df" style={{ marginRight: 15 }} />
      <Text style={{ flex: 1, color: theme === 'dark' ? '#fff' : '#000', fontSize: 15 }}>
        {title}
      </Text>
      {right ? right : <Ionicons name="chevron-forward" size={20} color="#888" />}
    </TouchableOpacity>
  );
const TAB_HEIGHT = 60; // floating tab height
  const TAB_BOTTOM_MARGIN = 16;
  return (
    <ImageBackground source={require('../../assets/background.jpg')} style={{ flex: 1 }}>
     <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <View style={{
        flex: 1,
        backgroundColor: theme === 'dark'
          ? 'rgba(0,0,0,0.9)'
          : 'rgba(255,255,255,0.2)'
      }}>

       <ScrollView
            contentContainerStyle={{ padding: 20, paddingBottom: TAB_HEIGHT + TAB_BOTTOM_MARGIN + 30 }}
          >

          {/* PROFILE */}
          <View style={{
            padding: 20,
            borderRadius: 20,
            marginBottom: 20,
            backgroundColor: theme === 'dark' ? '#1e1e1e' : '#fff',
            alignItems: 'center',
            elevation: 5
          }}>
            {student?.profilePic ? (
              <Image
                source={{ uri: student.profilePic }}
                style={{ width: 80, height: 80, borderRadius: 40 }}
              />
            ) : (
              <Ionicons name="person-circle" size={80} color="#6c5ce7" />
            )}

            <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 10, color: theme === 'dark' ? '#fff' : '#000' }}>
              {student?.name}
            </Text>

            <Text style={{ color: '#888' }}>{student?.email}</Text>

            <TouchableOpacity
              onPress={() => navigation.navigate('EditProfile')}
              style={{
                marginTop: 10,
                paddingHorizontal: 15,
                paddingVertical: 6,
                borderRadius: 20,
                backgroundColor: '#4e73df'
              }}
            >
              <Text style={{ color: '#fff' }}>Edit Profile</Text>
            </TouchableOpacity>
          </View>

          {/* PREFERENCES */}
          <View style={[styles.card]}>
            <Text style={{ color: '#888', marginBottom: 10 }}>Preferences</Text>

            <SettingItem
              icon="moon-outline"
              title="Dark Mode"
              right={<Switch value={theme === 'dark'} onValueChange={toggleTheme} />}
            />
          </View>

          {/* NOTIFICATIONS */}
          <View style={[styles.card]}>
            <Text style={{ color: '#888', marginBottom: 10 }}>Notifications</Text>

            <SettingItem
              icon="notifications-outline"
              title="Push Notifications"
              right={<Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />}
            />

            <SettingItem
              icon="mail-outline"
              title="Email Alerts"
              right={<Switch value={emailAlerts} onValueChange={setEmailAlerts} />}
            />
          </View>

          {/* SECURITY */}
          <View style={[styles.card]}>
            <Text style={{ color: '#888', marginBottom: 10 }}>Security</Text>

            <SettingItem
              icon="lock-closed-outline"
              title="Change Password"
              onPress={handleChangePassword}
            />

            <SettingItem
              icon="shield-checkmark-outline"
              title="Two-Factor Authentication"
              right={<Switch value={twoFactorEnabled} onValueChange={handleTwoFactorToggle} />}
            />
          </View>

          {/* DATA */}
          <View style={[styles.card]}>
            <Text style={{ color: '#888', marginBottom: 10 }}>Data</Text>

            <SettingItem
              icon="cloud-download-outline"
              title="Backup Data"
              onPress={handleBackup}
            />

            <SettingItem
              icon="trash-outline"
              title="Reset Data"
              onPress={handleResetData}
            />
          </View>

          {/* SUPPORT */}
          <View style={[styles.card]}>
            <Text style={{ color: '#888', marginBottom: 10 }}>Support</Text>

            <SettingItem
              icon="chatbox-ellipses-outline"
              title="Send Feedback"
              onPress={handleFeedback}
            />

            <SettingItem
              icon="document-text-outline"
              title="Terms & Conditions"
              onPress={() => setShowTermsModal(true)}
            />
          </View>

          {/* LOGOUT */}
          <View style={[styles.card]}>
            <SettingItem
              icon="log-out-outline"
              title="Logout"
              onPress={handleLogout}
            />
          </View>

          {/* VERSION */}
          <Text style={{
            textAlign: 'center',
            marginTop: 10,
            color: theme === 'dark' ? '#aaa' : '#555'
          }}>
            App Version {appVersion}
          </Text>

        </ScrollView>

        {/* TERMS MODAL */}
        <Modal visible={showTermsModal} transparent animationType="slide">
          <View style={{
            flex: 1,
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.6)',
            padding: 20
          }}>
            <View style={{
              borderRadius: 20,
              padding: 20,
              backgroundColor: theme === 'dark' ? '#2c2c2c' : '#fff'
            }}>
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 10,
                color: theme === 'dark' ? '#fff' : '#000'
              }}>
                Terms & Conditions
              </Text>

              <Text style={{
                fontSize: 14,
                marginBottom: 15,
                color: theme === 'dark' ? '#ccc' : '#555'
              }}>
                This app stores your student data locally. By using this app,
                you agree to data privacy and academic usage policies.
              </Text>

              <TouchableOpacity
                onPress={() => setShowTermsModal(false)}
                style={{
                  backgroundColor: '#4e73df',
                  padding: 12,
                  borderRadius: 10,
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

      </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}