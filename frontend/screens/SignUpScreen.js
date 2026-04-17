import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ImageBackground, ScrollView, KeyboardAvoidingView, Platform, Image, Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import { Ionicons } from '@expo/vector-icons';

export default function SignUpScreen({ navigation }) {
  const { setStudent } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleSignUp = async () => {
    if (!name || !email || !password) return Alert.alert('Error', 'Fill all fields');
    if (!validateEmail(email)) return Alert.alert('Error', 'Invalid email');
    if (password.length < 6) return Alert.alert('Error', 'Password must be 6+ chars');

    try {
      const usersData = await AsyncStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];

      if (users.some(u => u.email.toLowerCase() === email.toLowerCase()))
        return Alert.alert('Error', 'User already exists');

      const newUser = { name, email, password, semester:'', gpa:'', cgpa:'', profilePic:null };
      users.push(newUser);

      await AsyncStorage.setItem('users', JSON.stringify(users));
      await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
      setStudent(newUser);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  return (
    <ImageBackground source={require('../../assets/background.jpg')} style={{ flex:1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex:1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow:1, justifyContent:'center', alignItems:'center', padding:20 }}>

          {/* Splash Logo */}
          <Image source={require('../../assets/splash.png')} style={{ width:180, height:150, marginBottom:30 }} />

          {/* Card */}
          <View style={{
            width: '100%',
            backgroundColor: '#fff', // Always light
            borderRadius: 20,
            padding: 25,
            shadowColor: "#000",
            shadowOffset: { width:0, height:5 },
            shadowOpacity:0.2,
            shadowRadius:8,
            elevation:5,
          }}>
            <Text style={[styles.title, { textAlign:'center', marginBottom:20, color: '#000' }]}>Create Account</Text>

            {/* Name Input */}
            <View style={{
              flexDirection:'row', alignItems:'center',
              borderWidth:1, borderColor:'#ddd', borderRadius:12,
              paddingHorizontal:10, marginBottom:15, backgroundColor:'#f7f7f7'
            }}>
              <Ionicons name="person-outline" size={20} color="#888" style={{ marginRight:8 }} />
              <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ flex:1, height:45 }} placeholderTextColor="#888"/>
            </View>

            {/* Email Input */}
            <View style={{
              flexDirection:'row', alignItems:'center',
              borderWidth:1, borderColor:'#ddd', borderRadius:12,
              paddingHorizontal:10, marginBottom:15, backgroundColor:'#f7f7f7'
            }}>
              <Ionicons name="mail-outline" size={20} color="#888" style={{ marginRight:8 }} />
              <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={{ flex:1, height:45 }} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#888"/>
            </View>

            {/* Password Input */}
            <View style={{
              flexDirection:'row', alignItems:'center',
              borderWidth:1, borderColor:'#ddd', borderRadius:12,
              paddingHorizontal:10, marginBottom:20, backgroundColor:'#f7f7f7'
            }}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={{ marginRight:8 }} />
              <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry={!showPassword} style={{ flex:1, height:45 }} placeholderTextColor="#888"/>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20} color="#888" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={{
              backgroundColor:'#4e73df',
              paddingVertical:12,
              borderRadius:12,
              marginBottom:15,
              alignItems:'center'
            }} onPress={handleSignUp}>
              <Text style={{ color:'#fff', fontWeight:'bold', fontSize:16 }}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={{ textAlign:'center', color:'#4e73df', fontWeight:'bold' }}>Already have an account? Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}