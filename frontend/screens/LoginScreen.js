import React, { useState, useContext } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, Image, Alert, ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const { setStudent } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Error', 'Please fill all fields');
    if (!validateEmail(email)) return Alert.alert('Error', 'Invalid email');
    if (password.length < 6) return Alert.alert('Error', 'Password must be 6+ chars');

    setLoading(true);
    try {
      const usersData = await AsyncStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

      if (!user) {
        setLoading(false);
        return Alert.alert('Login failed', 'Invalid credentials');
      }

      await AsyncStorage.setItem('currentUser', JSON.stringify(user));
      setStudent(user);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      Alert.alert('Error', err.message);
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex:1, justifyContent:'center' }} />;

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
            backgroundColor: '#ffffff', // Always light
            borderRadius: 20,
            padding: 25,
            shadowColor: "#000",
            shadowOffset: { width:0, height:5 },
            shadowOpacity:0.2,
            shadowRadius:8,
            elevation:5,
          }}>
            <Text style={[styles.title, { textAlign:'center', marginBottom:20,color: '#000' }]}>Welcome Back</Text>

            {/* Email Input */}
            <View style={{
              flexDirection:'row', alignItems:'center',
              borderWidth:1, borderColor:'#ddd', borderRadius:12,
              paddingHorizontal:10, marginBottom:15, backgroundColor:'#f7f7f7'
            }}>
              <Ionicons name="mail-outline" size={20} color="#888" style={{ marginRight:8 }} />
              <TextInput 
                placeholder="Email" 
                value={email} 
                onChangeText={setEmail} 
                style={{ flex:1, height:45 }} 
                keyboardType="email-address" 
                autoCapitalize="none" 
                placeholderTextColor="#888"
              />
            </View>

            {/* Password Input */}
            <View style={{
              flexDirection:'row', alignItems:'center',
              borderWidth:1, borderColor:'#ddd', borderRadius:12,
              paddingHorizontal:10, marginBottom:20, backgroundColor:'#f7f7f7'
            }}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={{ marginRight:8 }} />
              <TextInput 
                placeholder="Password" 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry={!showPassword} 
                style={{ flex:1, height:45 }} 
                placeholderTextColor="#888"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20} color="#888" />
              </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity style={{
              backgroundColor:'#4e73df',
              paddingVertical:12,
              borderRadius:12,
              marginBottom:15,
              alignItems:'center'
            }} onPress={handleLogin}>
              <Text style={{ color:'#fff', fontWeight:'bold', fontSize:16 }}>Login</Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={{ textAlign:'center', color:'#4e73df', fontWeight:'bold' }}>
                Don't have an account? Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}