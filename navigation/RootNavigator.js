import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/AuthScreen';
import MainTabs from './MainTabs';
import AdminPanel from '../screens/AdminPanel';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name='Splash' component={SplashScreen} />

        <Stack.Screen name='Auth' component={AuthScreen} />

        <Stack.Screen name='Main' component={MainTabs} />
        <Stack.Screen name="AdminPanel" component={AdminPanel} />
        {/* ✅ ADD THIS SCREEN HERE */}
        <Stack.Screen
          name="ChangePassword"
          component={ChangePasswordScreen}
        />
      </Stack.Navigator>

  );
}
