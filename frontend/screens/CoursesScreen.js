import React, { useContext, useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  View,
  TextInput,
  Modal,
  StyleSheet,
  Platform
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { ThemeContext } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import { ProgressBar } from 'react-native-paper';
const TAB_HEIGHT = 60; // floating tab height
  const TAB_BOTTOM_MARGIN = 16;
const courses = [
  { name: 'Artificial Intelligence', timing: 'Mon 10-12', icon: 'brain', instructor: 'ai@university.edu', room: 'Room 101', credits: 3, progress: 0.8, color: '#4e73df', description: 'Learn AI fundamentals, neural networks, and machine learning concepts.' },
  { name: 'Parallel and Distributed Computing', timing: 'Tue 9-11', icon: 'planet', instructor: 'pdc@university.edu', room: 'Room 102', credits: 4, progress: 0.65, color: '#1cc88a', description: 'Study parallel algorithms, distributed systems, and performance optimization.' },
  { name: 'Compiler Construction', timing: 'Wed 11-1', icon: 'code-slash', instructor: 'cc@university.edu', room: 'Room 103', credits: 3, progress: 0.9, color: '#f6c23e', description: 'Understand lexical analysis, parsing, code generation, and optimization techniques.' },
  { name: 'Computer Network', timing: 'Thu 1-3', icon: 'wifi', instructor: 'cn@university.edu', room: 'Room 104', credits: 4, progress: 0.5, color: '#36b9cc', description: 'Explore networking concepts, protocols, and communication models.' },
  { name: 'Entrepreneurship', timing: 'Fri 10-12', icon: 'business', instructor: 'entrepreneur@university.edu', room: 'Room 105', credits: 2, progress: 0.7, color: '#e74a3b', description: 'Learn business models, startups, funding, and market strategies.' },
  { name: 'Mobile App Development', timing: 'Mon 2-4', icon: 'phone-portrait', instructor: 'mad@university.edu', room: 'Room 106', credits: 3, progress: 0.6, color: '#858796', description: 'Build native and cross-platform mobile applications with React Native.' },
  { name: 'Web Development', timing: 'Tue 3-5', icon: 'globe', instructor: 'web@university.edu', room: 'Room 107', credits: 2, progress: 0.9, color: '#f6c23e', description: 'Learn front-end and back-end web development technologies.' },
];

const timetable = {
  Mon: ['Artificial Intelligence', 'Mobile App Development'],
  Tue: ['Parallel and Distributed Computing', 'Web Development'],
  Wed: ['Compiler Construction'],
  Thu: ['Computer Network'],
  Fri: ['Entrepreneurship'],
};

export default function CoursesScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = globalStyles(theme);

  const [searchText, setSearchText] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeDay, setActiveDay] = useState(null);

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const getCourseByName = name => courses.find(c => c.name === name);

  return (
    <ImageBackground
      source={require('../../assets/background.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <View style={{
        flex: 1,
        backgroundColor: theme === 'dark' ? 'rgba(0,0,0,0.9)' : 'rgba(255,255,255,0.2)',
      }}>
        <ScrollView
            contentContainerStyle={{ padding: 20, paddingBottom: TAB_HEIGHT + TAB_BOTTOM_MARGIN + 30 }}
          >
          <Text style={styles.title}>Enrolled Courses</Text>

          <TextInput
            placeholder="Search courses..."
            placeholderTextColor={theme === 'dark' ? '#ccc' : '#666'}
            value={searchText}
            onChangeText={setSearchText}
            style={[styles.input, { marginBottom: 20 }]}
          />

          {/* Courses List with mini progress bar */}
          {filteredCourses.map((course, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.card,
                {
                  backgroundColor: theme === 'dark' ? '#1e1e1e' : '#f5f5f5',
                  marginBottom: 12,
                  padding: 16,
                  borderRadius: 14,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 3 },
                  shadowOpacity: 0.3,
                  shadowRadius: 5,
                  elevation: 5,
                },
              ]}
              onPress={() => setSelectedCourse(course)}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                 <Ionicons
                  name={course.icon}
                  size={24}
                  color={course.color}
                  style={{ marginRight: 10 }}
                />
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: theme === 'dark' ? '#fff' : '#000',
                }}>
                  {course.name}
                </Text>
                <ProgressBar
                  progress={course.progress}
                  color={course.color}
                  style={{ width: 60, height: 8, borderRadius: 4 }}
                />
              </View>
            </TouchableOpacity>
          ))}

          <Text style={[styles.title, { marginTop: 25 }]}>Weekly Timetable</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            {Object.keys(timetable).map(day => (
              <TouchableOpacity
                key={day}
                onPress={() => setActiveDay(day === activeDay ? null : day)}
                style={{
                  paddingVertical: 6,
                  paddingHorizontal: 14,
                  borderRadius: 14,
                  backgroundColor: day === activeDay ? '#4e73df' : theme === 'dark' ? '#333' : '#eee',
                }}
              >
                <Text style={{ color: day === activeDay ? '#fff' : theme === 'dark' ? '#fff' : '#000', fontWeight: 'bold' }}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeDay && (
            <View style={[styles.card, { padding: 12, marginBottom: 12 }]}>
              {timetable[activeDay].map((courseName, i) => {
                const course = getCourseByName(courseName);
                if (!course) return null;
                return (
                  <TouchableOpacity
                    key={i}
                    onPress={() => setSelectedCourse(course)}
                    style={{
                      paddingVertical: 8,
                      paddingHorizontal: 12,
                      backgroundColor: course.color + '33',
                      marginBottom: 8,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ color: theme === 'dark' ? '#fff' : '#000', fontWeight: 'bold', fontSize: 15 }}>
                      {course.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Course Details Modal */}
          <Modal
            visible={!!selectedCourse}
            transparent
            animationType="slide"
            onRequestClose={() => setSelectedCourse(null)}
          >
            <View style={modalStyles.modalBackground}>
              <View
                style={[
                  modalStyles.modalContainer,
                  { backgroundColor: theme === 'dark' ? '#2c2c2c' : '#fff' },
                ]}
              >
                {selectedCourse && (
                  <>
                    <Text style={[modalStyles.courseTitle, { color: theme === 'dark' ? '#fff' : '#000' }]}>
                      {selectedCourse.name}
                    </Text>

                    <Text style={[modalStyles.courseDescription, { color: theme === 'dark' ? '#ccc' : '#555' }]}>
                      {selectedCourse.description}
                    </Text>

                    <View style={modalStyles.detailRow}>
                      <Ionicons name="time-outline" size={20} color={selectedCourse.color} />
                      <Text style={modalStyles.detailText}>{selectedCourse.timing}</Text>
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

                    <Text style={[modalStyles.detailText, { marginTop: 10 }]}>Progress:</Text>
                    <ProgressBar
                      progress={selectedCourse.progress}
                      color={selectedCourse.color}
                      style={{ height: 14, borderRadius: 7, marginBottom: 8 }}
                    />
                    <Text style={{ fontWeight: 'bold', color: theme === 'dark' ? '#fff' : '#000', marginBottom: 15 }}>
                      {Math.round(selectedCourse.progress * 100)}%
                    </Text>

                    <TouchableOpacity
                      style={[modalStyles.button, { backgroundColor: selectedCourse.color }]}
                      onPress={() => setSelectedCourse(null)}
                    >
                      <Text style={modalStyles.buttonText}>Close</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>
          </Modal>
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
    color: '#333',
  },
  button: {
    marginTop: 10,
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