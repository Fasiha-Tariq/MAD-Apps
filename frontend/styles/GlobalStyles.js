import { StyleSheet } from "react-native";

export const COLORS = {
  primary: "#363864",
  secondary: "#363864",
  background: "#F8F9FD",
  card: "#FFFFFF",
  headerText: "#2E2E48",
  textSecondary: "#6B7280",
  accent: "#363864",
  inputBackground: "#EEF1FF",
};

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 22,
    paddingTop: 40,
  },

  header: {
    fontSize: 30,
    fontWeight: "700",
    color: COLORS.headerText,
    marginBottom: 25,
    letterSpacing: 0.5,
  },

  card: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 22,
    marginBottom: 20,
    shadowColor: "#363864",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 6,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.headerText,
    marginBottom: 12,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 15,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },

  buttonSecondary: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.5,
  },

  input: {
    backgroundColor: COLORS.inputBackground,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },

  label: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 6,
    color: COLORS.textSecondary,
  },

  section: {
    marginBottom: 20,
  },
});