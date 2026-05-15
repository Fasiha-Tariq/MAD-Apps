import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#4F46E5',
  secondary: '#7C3AED',
  white: '#fff',
  black: '#000',
  gray: '#6B7280',
  light: '#F3F4F6',
  danger: '#EF4444',
  success: '#10B981',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginVertical: 10,
    elevation: 5,
  },
});