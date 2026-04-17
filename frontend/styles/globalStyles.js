// globalStyles.js
import { StyleSheet } from 'react-native';

// Theme-aware function
export const globalStyles = (theme = 'light') =>
  StyleSheet.create({
    // ---------------------- Containers ----------------------
    container: {
      flex: 1,
      padding: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',// theme === 'light' ? '#fff' : '#121212',
    },

    scrollContainer: {
      flexGrow: 1,
      padding: 20,
      justifyContent: 'center',
    },

    // ---------------------- Text ----------------------
    title: {
      fontSize: 28,
      fontWeight: '700',
      marginBottom: 20,
      color: theme === 'light' ? '#333' : '#fff',
      fontFamily: 'System',
      textAlign: 'center',
    },
    text: {
      fontSize: 16,
      color: theme === 'light' ? '#333' : '#ddd',
      fontFamily: 'System',
    },
    linkText: {
      fontSize: 14,
      color: '#4e73df',
      marginTop: 15,
      textDecorationLine: 'underline',
      fontFamily: 'System',
    },

    // ---------------------- Inputs ----------------------
    input: {
      width: '100%',
      height: 50,
      backgroundColor: theme === 'light' ? '#f5f5f5' : '#1e1e1e',
      color: theme === 'light' ? '#000' : '#fff',
      paddingHorizontal: 15,
      borderRadius: 10,
      marginVertical: 8,
      fontSize: 16,
    },

    // ---------------------- Buttons ----------------------
    button: {
      width: '100%',
      height: 50,
      backgroundColor: '#4e73df',
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#fff',
      fontFamily: 'System',
    },

    // ---------------------- Cards ----------------------
    card: {
      backgroundColor: theme === 'light' ? '#f5f5f5' : '#1e1e1e',
      padding: 15,
      borderRadius: 12,
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 3,
    },

    // ---------------------- Row layout ----------------------
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      marginVertical: 10,
    },

    // ---------------------- Profile Picture ----------------------
    profilePic: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 20,
    },
  });