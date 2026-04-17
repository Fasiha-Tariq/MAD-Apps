import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  StatusBar,
  Dimensions,
  Alert,
  Platform,
  ActionSheetIOS,
  Animated,
  Modal,
  StyleSheet,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { ProgressBar } from 'react-native-paper';

import { StudentContext } from '../context/StudentContext';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import { useRandomQuote } from '../hooks/useRandomQuote';

export default function HomeScreen() {
  const { student, setStudent } = useContext(StudentContext);
  const { theme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  const { quote, loading: quoteLoading } = useRandomQuote();
  const TAB_HEIGHT = 60; // floating tab height
  const TAB_BOTTOM_MARGIN = 16;
  const [notifications] = useState([
    { id: 1, text: 'Assignment due tomorrow', read: false },
    { id: 2, text: 'New lecture uploaded', read: true },
  ]);

  const gpaHistory = [3.76, 4, 4, 4, 3.97];
  const [animatedProgress] = useState(new Animated.Value(0));

  // ---------------- LOAD STUDENT ----------------
  useEffect(() => {
    const loadData = async () => {
      const data = await AsyncStorage.getItem('currentUser');
      if (data) setStudent(JSON.parse(data));
    };
    loadData();
  }, []);

  // ---------------- PROFILE IMAGE ----------------
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permission required');

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) updateProfilePic(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permission required');

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) updateProfilePic(result.assets[0].uri);
  };

  const updateProfilePic = async (uri) => {
    const updated = { ...student, profilePic: uri };
    setStudent(updated);

    const users = JSON.parse(await AsyncStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.email === student.email);
    if (index !== -1) users[index] = updated;

    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('currentUser', JSON.stringify(updated));
  };

  const selectProfilePicture = () => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { options: ['Cancel', 'Take Photo', 'Choose from Library'], cancelButtonIndex: 0 },
        (i) => i === 1 ? takePhoto() : i === 2 && pickImage()
      );
    } else {
      Alert.alert('Select Photo', '', [
        { text: 'Take Photo', onPress: takePhoto },
        { text: 'Gallery', onPress: pickImage },
        { text: 'Cancel', style: 'cancel' },
      ]);
    }
  };

  if (!student) return <Text>Loading...</Text>;

  const cgpaProgress = parseFloat(student.cgpa || 0) / 4;

  // Animate academic progress
  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: cgpaProgress,
      duration: 1200,
      useNativeDriver: false,
    }).start();
  }, [cgpaProgress]);

  const screenWidth = Dimensions.get('window').width - 40;

  // ---------------- TODAY'S COURSES ----------------
  const todayCourses = [
    { subject: 'AI', time: '10:00 AM', color: '#4e73df', instructor: 'ai@university.edu', room: 'Room 101', credits: 3, description: 'Learn AI fundamentals, neural networks, and machine learning concepts.' },
    { subject: 'PDC', time: '12:00 PM', color: '#1cc88a', instructor: 'pdc@university.edu', room: 'Room 102', credits: 4, description: 'Study parallel algorithms, distributed systems, and performance optimization.' },
    { subject: 'CC', time: '2:00 PM', color: '#f6c23e', instructor: 'cc@university.edu', room: 'Room 103', credits: 3, description: 'Understand lexical analysis, parsing, code generation, and optimization techniques.' },
  ];

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ImageBackground source={require('../../assets/background.jpg')} style={{ flex: 1 }}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
       <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <View style={{
        flex: 1,
        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.9)' : 'rgba(255,255,255,0.15)'
      }}>
         <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: TAB_HEIGHT + TAB_BOTTOM_MARGIN + 30 }}>
          {/* Profile Section */}
          <View style={{
            alignItems: 'center',
            marginBottom: 20,
            padding: 15,
            borderRadius: 20,
            backgroundColor: theme === 'dark' ? '#1e1e1e' : '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 6,
          }}>
            <TouchableOpacity onPress={selectProfilePicture}>
              {student.profilePic ? (
                <Image source={{ uri: student.profilePic }} style={styles.profilePic} />
              ) : (
                <Ionicons name="person-circle" size={100} color="#6c5ce7" />
              )}
            </TouchableOpacity>
            <Text style={[styles.title, { marginTop: 10 }]}>{student.name}</Text>
            <Text style={styles.text}>{student.email}</Text>
          </View>

          {/* Dashboard Cards */}
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
            
              {[
                { label: 'Semester', value: student.semester, icon: 'school', color: '#4e73df' },
                { label: 'GPA', value: student.gpa, icon: 'stats-chart', color: '#1cc88a' },
                { label: 'CGPA', value: student.cgpa, icon: 'trophy', color: '#f6c23e' },
                
              ].map((card, i) => (
                <View key={i} style={{
                  width: "30%",
                  paddingVertical: 20,
                  borderRadius: 20,
                  backgroundColor: theme === 'dark' ? '#2a2a2a' : '#fff',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 5 },
                  shadowOpacity: 0.2,
                  shadowRadius: 6,
                  elevation: 4,
                  alignItems: 'center',
                }}>
                  <Ionicons name={card.icon} size={28} color={card.color} />
                <Text style={{ marginTop: 5, color: theme === "dark" ? "#fff" : "#333" }}>
                  {card.label}
                </Text>
                <Text style={{ fontWeight: "bold", fontSize: 16 }}>{card.value || "-"}</Text>
                  
                </View>
              ))}
            
          </View>

          {/* Academic Progress */}
          <View style={{
            padding: 15,
            borderRadius: 20,
            marginBottom: 20,
            backgroundColor: theme === 'dark' ? '#1c1c1e' : '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 6,
            elevation: 5,
          }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Academic Progress</Text>
            <View style={{ height: 12, backgroundColor: '#ddd', borderRadius: 10, overflow: 'hidden' }}>
              <Animated.View style={{
                height: 12,
                width: animatedProgress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                backgroundColor: '#4e73df',
                borderRadius: 10,
              }} />
            </View>
            <Text style={{ marginTop: 5 }}>{(cgpaProgress * 100).toFixed(0)}%</Text>
          </View>

          {/* GPA Chart */}
          <View style={{
            padding: 15,
            borderRadius: 20,
            marginBottom: 20,
            backgroundColor: theme === 'dark' ? '#1c1c1e' : '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 5,
          }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>GPA Progress</Text>
            <LineChart
              data={{ labels: ['Sem1', 'Sem2', 'Sem3', 'Sem4', 'Sem5'], datasets: [{ data: gpaHistory }] }}
              width={Dimensions.get('window').width - 90}
              height={180}
              chartConfig={{
                backgroundGradientFrom: theme === 'dark' ? '#1c1c1e' : '#fff',
                backgroundGradientTo: theme === 'dark' ? '#1c1c1e' : '#fff',
                decimalPlaces: 2,
                color: () => '#4e73df',
                labelColor: () => theme === 'dark' ? '#fff' : '#333',
              }}
              style={{ borderRadius: 15 }}
            />
          </View>

          {/* Today's Schedule with Modal */}
          <View style={[styles.card, { marginTop: 20 }]}>
            <Text style={{ marginBottom: 10, fontWeight: 'bold' }}>Today's Schedule</Text>
            {todayCourses.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  setSelectedCourse(item);
                  setModalVisible(true);
                }}
                style={{
                  flexDirection: 'row',
                  marginBottom: 10,
                  alignItems: 'center',
                  padding: 10,
                  borderRadius: 12,
                  backgroundColor: item.color + '22'
                }}
              >
                <Ionicons name="time-outline" size={20} color={item.color} style={{ marginRight: 10 }} />
                <View>
                  <Text style={{ fontWeight: 'bold', color: theme === 'dark' ? '#fff' : '#333' }}>{item.subject}</Text>
                  <Text style={{ color: theme === 'dark' ? '#aaa' : '#555' }}>{item.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Course Modal */}
          <Modal
            visible={modalVisible}
            transparent
            animationType="slide"
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={modalStyles.modalBackground}>
              <View style={[modalStyles.modalContainer, { backgroundColor: theme === 'dark' ? '#2c2c2c' : '#fff' }]}>
                {selectedCourse && (
                  <>
                    <Text style={[modalStyles.courseTitle, { color: theme === 'dark' ? '#fff' : '#000' }]}>
                      {selectedCourse.subject}
                    </Text>
                    <Text style={[modalStyles.courseDescription, { color: theme === 'dark' ? '#ccc' : '#555' }]}>
                      {selectedCourse.description}
                    </Text>

                    <View style={modalStyles.detailRow}>
                      <Ionicons name="time-outline" size={20} color={selectedCourse.color} />
                      <Text style={modalStyles.detailText}>{selectedCourse.time}</Text>
                    </View>

                    <View style={modalStyles.detailRow}>
                      <MaterialIcons name="person-outline" size={20} color={selectedCourse.color} />
                      <Text style={modalStyles.detailText}>{selectedCourse.instructor}</Text>
                    </View>

                    <View style={modalStyles.detailRow}>
                      <Ionicons name="location-outline" size={20} color={selectedCourse.color} />
                      <Text style={modalStyles.detailText}>{selectedCourse.room}</Text>
                    </View>

                    <View style={modalStyles.detailRow}>
                      <Ionicons name="reader-outline" size={20} color={selectedCourse.color} />
                      <Text style={modalStyles.detailText}>{selectedCourse.credits} Credits</Text>
                    </View>

                    <TouchableOpacity
                      style={[modalStyles.button, { backgroundColor: selectedCourse.color }]}
                      onPress={() => setModalVisible(false)}
                    >
                      <Text style={modalStyles.buttonText}>Close</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </Modal>

          {/* Notifications */}
          <View style={{
            padding: 15,
            borderRadius: 20,
            marginBottom: 20,
            backgroundColor: theme === 'dark' ? '#1c1c1e' : '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 5,
          }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>Notifications</Text>
            {notifications.map(item => (
              <View key={item.id} style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 12,
                borderRadius: 12,
                marginBottom: 10,
                backgroundColor: item.read ? 'transparent' : '#eef2ff'
              }}>
                <Ionicons name="notifications" size={20} color={item.read ? '#888' : '#4e73df'} style={{ marginRight: 10 }} />
                <Text style={{ color: theme === 'dark' ? '#494848' : '#333' }}>{item.text}</Text>
              </View>
            ))}
          </View>

          {/* Quote */}
          <View style={{
            padding: 15,
            borderRadius: 20,
            marginBottom: 20,
            borderLeftWidth: 4,
            borderLeftColor: '#4e73df',
            backgroundColor: theme === 'dark' ? '#1c1c1e' : '#fff',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.2,
            shadowRadius: 6,
            elevation: 5,
          }}>
            <Text style={{ fontStyle: 'italic', textAlign: 'center', color: theme === 'dark' ? '#fff' : '#333' }}>
              💡 {quoteLoading ? "Loading..." : quote}
            </Text>
          </View>

        </ScrollView>
      </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const modalStyles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
  },
  modalContainer: {
    borderRadius: 14,
    padding: 20,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 15,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    marginLeft: 8,
  },
  button: {
    marginTop: 15,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});