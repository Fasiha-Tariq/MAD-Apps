import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

import {
  subscribeCartItems,
  removeCartItemService,
  updateCartItemService,
} from "../services/cartService";

export default function CartScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode } = useContext(ThemeContext);
  const styles = getStyles(darkMode);
  // ================= REALTIME CART =================
  useEffect(() => {
    if (!user?.uid) return;

    const unsubscribe = subscribeCartItems(user.uid, (items) => {
      setCart(items);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // ================= REMOVE ITEM =================
  const removeItem = async (cartId) => {
    try {
      await removeCartItemService(cartId);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // ================= INCREASE QTY =================
  const increaseQty = async (item) => {
    try {
      await updateCartItemService(item.cartId, item.quantity + 1);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // ================= DECREASE QTY =================
  const decreaseQty = async (item) => {
    try {
      if (item.quantity === 1) {
        await removeItem(item.cartId);
        return;
      }

      await updateCartItemService(item.cartId, item.quantity - 1);
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // ================= GET ITEM PRICE =================
  const getItemPrice = (item) => {
    return item.finalPrice ? item.finalPrice : item.price;
  };

  // ================= TOTAL =================
  const total = cart.reduce(
    (sum, item) =>
      sum + getItemPrice(item) * item.quantity,
    0
  );

  // ================= PRODUCT CARD =================
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* IMAGE */}
      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={styles.image}
        />
      ) : (
        <View style={styles.noImage}>
          <Text>No Image</Text>
        </View>
      )}

      {/* PRODUCT NAME */}
      <Text style={styles.name}>{item.name}</Text>

      {/* PRICE */}
      {item.finalPrice ? (
        <View style={styles.priceRow}>
          <Text style={styles.oldPrice}>Rs {item.price}</Text>
          <Text style={styles.price}> Rs {item.finalPrice}</Text>
        </View>
      ) : (
        <Text style={styles.price}>Rs {item.price}</Text>
      )}

      {/* QUANTITY CONTROLS */}
      <View style={styles.qtyRow}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => decreaseQty(item)}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>

        <Text style={styles.qtyNumber}>{item.quantity}</Text>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => increaseQty(item)}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* SUBTOTAL */}
      <Text style={styles.subtotal}>
        Subtotal: Rs {getItemPrice(item) * item.quantity}
      </Text>

      {/* REMOVE */}
      <TouchableOpacity
        onPress={() => removeItem(item.cartId)}
      >
        <Text style={styles.remove}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  // ================= LOADING =================
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#4F46E5"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>🛒 My Cart</Text>

      {/* EMPTY CART */}
      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Cart is Empty 🛒
          </Text>
        </View>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.cartId}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 100,
          }}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
        />
      )}

      {/* CHECKOUT */}
      {cart.length > 0 && (
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>
            Checkout • Rs {total}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
const getStyles = (darkMode) =>
  StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: darkMode ? '#111' : "#F3F4F6",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 15,
    color: darkMode ? "#fff" : "#111827",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 20,
    color: darkMode ? "#D1D5DB" : "#6B7280",
    fontWeight: "600",
  },

  card: {
    backgroundColor: darkMode ? "#1F2937" : "#fff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 15,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 170,
    borderRadius: 14,
    marginBottom: 12,
    backgroundColor: "#E5E7EB",
  },

  noImage: {
    width: "100%",
    height: 170,
    borderRadius: 14,
    backgroundColor: darkMode ? "#374151" : "#ddd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "800",
    color: darkMode ? "#fff" : "#111827",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  oldPrice: {
    fontSize: 14,
    color: darkMode ? "#9CA3AF" : "#9CA3AF",
    textDecorationLine: "line-through",
  },

  price: {
    color: "#10B981",
    fontWeight: "800",
    fontSize: 17,
    marginTop: 6,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  qtyBtn: {
    backgroundColor: darkMode ? "#374151" : "#E5E7EB",
    width: 38,
    height: 38,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },

  qtyText: {
    fontSize: 20,
    fontWeight: "800",
    color: darkMode ? "#fff" : "#111827",
  },

  qtyNumber: {
    marginHorizontal: 18,
    fontSize: 18,
    fontWeight: "800",
    color: darkMode ? "#fff" : "#111827",
  },

  subtotal: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#4F46E5",
  },

  remove: {
    color: "#EF4444",
    marginTop: 12,
    fontWeight: "700",
    fontSize: 14,
  },

  checkoutBtn: {
    backgroundColor: "#4F46E5",
    padding: 16,
    borderRadius: 14,
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
    elevation: 5,
  },

  checkoutText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "800",
    fontSize: 17,
  },
});