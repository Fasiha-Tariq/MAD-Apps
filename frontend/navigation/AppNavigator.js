import React, { useContext, useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import SplashScreen from '../screens/SplashScreen';
import HomeTabs from './TabNavigator';
import { StudentContext } from '../context/StudentContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { student, setStudent } = useContext(StudentContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem('currentUser');
        if (userData) setStudent(JSON.parse(userData));
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  if (loading) return <SplashScreen />;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!student ? (
        <>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
        </>
      ) : (
        <Stack.Screen name="HomeTabs" component={HomeTabs} />
      )}
    </Stack.Navigator>
  );
}