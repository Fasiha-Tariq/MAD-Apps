import React, { useState, useContext, useEffect } from 'react';
import {
  ImageBackground,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
  ScrollView,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';

export default function EditProfileScreen({ navigation }) {
  const { student, setStudent } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState('');
  const [semester, setSemester] = useState('');
  const [gpa, setGPA] = useState('');
  const [cgpa, setCGPA] = useState('');
  const [profilePic, setProfilePic] = useState(null);

  // Load user
  useEffect(() => {
    const loadStudent = async () => {
      const data = await AsyncStorage.getItem('currentUser');
      if (data) {
        const parsed = JSON.parse(data);
        setName(parsed.name);
        setSemester(parsed.semester);
        setGPA(parsed.gpa);
        setCGPA(parsed.cgpa);
        setProfilePic(parsed.profilePic);
      }
    };
    loadStudent();
  }, []);

  // Save
  const handleSave = async () => {
    const updatedStudent = { ...student, name, semester, gpa, cgpa, profilePic };
    setStudent(updatedStudent);

    const users = JSON.parse(await AsyncStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.email === student.email);
    if (index !== -1) users[index] = updatedStudent;

    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('currentUser', JSON.stringify(updatedStudent));

    Alert.alert('Success', 'Profile updated');
    navigation.goBack();
  };

  // Image Picker
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permission required');

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) setProfilePic(result.assets[0].uri);
  };

  return (
    <ImageBackground
      source={require('../../assets/background.jpg')}
      style={{ flex: 1 }}
    >
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />

      {/* Overlay */}
      <View style={{
        flex: 1,
        backgroundColor: theme === 'dark'
          ? 'rgba(0,0,0,0.85)'
          : 'rgba(255,255,255,0.2)'
      }}>

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: 'center',
            paddingTop: 50,
            paddingBottom: 30
          }}
          keyboardShouldPersistTaps="handled"
        >

          {/* Profile Image */}
          <TouchableOpacity onPress={pickImage} style={{ marginBottom: 20 }}>
            {profilePic ? (
              <Image
                source={{ uri: profilePic }}
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: 55,
                  borderWidth: 3,
                  borderColor: '#4e73df'
                }}
              />
            ) : (
              <Ionicons name="person-circle" size={110} color="#4e73df" />
            )}
          </TouchableOpacity>

          {/* Card */}
          <View style={{
            width: '90%',
            borderRadius: 20,
            padding: 20,

            // ✅ Clean solid card color
            backgroundColor: theme === 'dark' ? '#1e1e1e' : '#ffffff',

            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.25,
            shadowRadius: 6,
            elevation: 6,
          }}>

            {/* Title */}
            <Text style={{
              fontSize: 22,
              fontWeight: 'bold',
              marginBottom: 20,
              textAlign: 'center',
              color: theme === 'dark' ? '#fff' : '#000'
            }}>
              Edit Profile
            </Text>

            {/* Input Row */}
            {[
              { icon: 'person-outline', value: name, setter: setName, placeholder: 'Name' },
              { icon: 'school-outline', value: semester, setter: setSemester, placeholder: 'Semester' },
              { icon: 'stats-chart-outline', value: gpa, setter: setGPA, placeholder: 'GPA' },
              { icon: 'trophy-outline', value: cgpa, setter: setCGPA, placeholder: 'CGPA' },
            ].map((field, index) => (
              <View key={index} style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 15,
                borderRadius: 12,
                paddingHorizontal: 12,

                // input background
                backgroundColor: theme === 'dark' ? '#2c2c2c' : '#f1f3f6'
              }}>
                <Ionicons name={field.icon} size={20} color="#4e73df" />

                <TextInput
                  placeholder={field.placeholder}
                  placeholderTextColor={theme === 'dark' ? '#aaa' : '#666'}
                  value={field.value}
                  onChangeText={field.setter}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    marginLeft: 10,
                    color: theme === 'dark' ? '#fff' : '#000'
                  }}
                />
              </View>
            ))}

            {/* Update Button */}
            <TouchableOpacity
              onPress={handleSave}
              style={{
                marginTop: 10,
                paddingVertical: 14,
                borderRadius: 14,
                alignItems: 'center',
                backgroundColor: '#4e73df'
              }}
            >
              <Text style={{
                color: '#fff',
                fontWeight: 'bold',
                fontSize: 16
              }}>
                Update Profile
              </Text>
            </TouchableOpacity>

          </View>

        </ScrollView>
      </View>
    </ImageBackground>
  );
}