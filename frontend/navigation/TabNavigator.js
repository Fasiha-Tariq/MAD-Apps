import React, { useContext } from 'react';
import { View, Text, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import CoursesScreen from '../screens/CoursesScreen';
import SettingsStack from './SettingsStack';
import { ThemeContext } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  const TabBarBackground = () => (
    <LinearGradient
      colors={isDark ? ['#121212', '#1f1f1f'] : ['#fff', '#e6e6e6']}
      style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        right: 16,
        height: 60,
        borderRadius: 35,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 10,
        elevation: 5,
      }}
    />
  );

  const screenOptions = ({ route }) => ({
    headerShown: true,
    headerStyle: {
      backgroundColor: isDark ? '#1f1f1f' : '#fff',
      shadowColor: 'transparent',
    },
    headerTitle: () => (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={require('../../assets/splash.png')}
          style={{ width: 32, height: 32, borderRadius: 16, marginRight: 8 }}
        />
        <Text style={{ color: isDark ? '#fff' : '#000', fontWeight: 'bold', fontSize: 16 }}>
          Student Portal
        </Text>
      </View>
    ),
    tabBarShowLabel: false,
    tabBarStyle: {
      position: 'absolute',
      bottom: 16,
      left: 16,
      right: 16,
      height: 80,
      borderRadius: 35,
      backgroundColor: 'transparent',
      borderTopWidth: 0,
      elevation: 0,
    },
    tabBarBackground: TabBarBackground,
    tabBarIcon: ({ focused }) => {
      let iconName = '';
      if (route.name === 'Home') iconName = 'home-outline';
      else if (route.name === 'Courses') iconName = 'book-outline';
      else if (route.name === 'Settings') iconName = 'settings-outline';
      return (
        <Ionicons
          name={iconName}
          size={28}
          color={focused ? '#4e73df' : isDark ? '#888' : '#aaa'}
        />
      );
    },
  });

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Settings" component={SettingsStack} />
    </Tab.Navigator>
  );
}