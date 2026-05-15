import { Alert } from "react-native";


// ➤ SHOW ALERT (Reusable)
export const showAlert = (title, message) => {
  Alert.alert(title, message);
};


// ➤ FORMAT PRICE
export const formatPrice = (price) => {
  if (!price) return "$0";
  return `$${parseFloat(price).toFixed(2)}`;
};


// ➤ GENERATE RANDOM ID (for invoice, etc.)
export const generateId = () => {
  return (
    "INV-" +
    Math.random().toString(36).substr(2, 9).toUpperCase()
  );
};


// ➤ CALCULATE CART TOTAL
export const calculateTotal = (cartItems) => {
  return cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
};


// ➤ VALIDATE EMAIL
export const isValidEmail = (email) => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};


// ➤ SHORT TEXT (for UI cards)
export const shortText = (text, length = 20) => {
  if (!text) return "";
  return text.length > length
    ? text.substring(0, length) + "..."
    : text;
};