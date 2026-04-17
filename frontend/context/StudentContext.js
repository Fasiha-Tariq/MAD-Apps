import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const loadCurrentUser = async () => {
      const current = await AsyncStorage.getItem('currentUser');
      if (current) setStudent(JSON.parse(current));
    };
    loadCurrentUser();
  }, []);

  return (
    <StudentContext.Provider value={{ student, setStudent }}>
      {children}
    </StudentContext.Provider>
  );
};