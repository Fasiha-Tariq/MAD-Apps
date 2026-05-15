import React, {
  useEffect,
  useState,
  useContext,
} from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
} from "react-native";

import {
  collection,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
} from "firebase/firestore";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { db } from "../firebase/config";
import { AuthContext } from "../context/AuthContext";

export default function OrdersScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [now, setNow] = useState(Date.now());
  const { darkMode } = useContext(ThemeContext);
  const styles = getStyles(darkMode);
  // live timer (for 2 min cancel rule)
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // fetch orders
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, "orders"),
      where("userId", "==", user.uid)
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const list = [];

      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });

      setOrders(list);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  // 2 min cancel logic (LIVE)
  const canCancel = (createdAt) => {
    if (!createdAt?.seconds) return false;
    const diff = (now - createdAt.seconds * 1000) / 60000;
    return diff <= 2;
  };

  const getRemainingTime = (createdAt) => {
    if (!createdAt?.seconds) return 0;
    const diff = (now - createdAt.seconds * 1000) / 1000;
    return Math.max(0, 120 - diff);
  };

  const cancelOrder = async (id) => {
    await updateDoc(doc(db, "orders", id), {
      status: "cancelled",
    });

    Alert.alert("Cancelled", "Order cancelled successfully");
  };

  // tracking steps
  const steps = [
    "Order Placed",
    "Preparing",
    "Shipped",
    "Out for Delivery",
    "Delivered",
  ];

  const stepIndex = (status) => {
    switch (status) {
      case "pending": return 0;
      case "confirmed": return 1;
      case "shipped": return 2;
      case "out_for_delivery": return 3;
      case "delivered": return 4;
      default: return 0;
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#800020" />
      </View>
    );
  }

  // ================= FULL INVOICE =================
 if (selectedOrder) {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setSelectedOrder(null)}>
          <Ionicons name="chevron-back" size={24} color={darkMode ? "#fff" : "#2B2B2B"} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Invoice</Text>

        <View />
      </View>

      <ScrollView>

        {/* INVOICE CARD HEADER */}
        <View style={styles.invoiceHeaderCard}>
          <Text style={styles.invoiceId}>
            #{selectedOrder.invoiceId}
          </Text>

          <Text style={styles.invoiceDate}>
            {selectedOrder.orderDate}
          </Text>

          <Text style={styles.paymentMethod}>
            Payment: {selectedOrder.paymentMethod}
          </Text>

          <Text style={styles.statusText}>
            Status: {selectedOrder.status}
          </Text>
        </View>

        {/* CUSTOMER */}
        <View style={styles.invoiceSection}>
          <Text style={styles.sectionTitle}>Customer Details</Text>
          <Text style={styles.text}>{selectedOrder.customer}</Text>
          <Text style={styles.text}>{selectedOrder.address}</Text>
        </View>

        {/* ITEMS */}
        <View style={styles.invoiceSection}>
          <Text style={styles.sectionTitle}>Items</Text>

          {selectedOrder.items.map((p, i) => (
            <View key={i} style={styles.itemRow}>
              <Text style={styles.itemName}>{p.name}</Text>
              <Text style={styles.itemQty}>Qty: {p.quantity}</Text>
              <Text style={styles.itemPrice}>Rs {p.price}</Text>
            </View>
          ))}
        </View>

        {/* TOTAL SUMMARY */}
        <View style={styles.totalBox}>
          <View style={styles.totalRow}>
            <Text>Subtotal</Text>
            <Text>Rs {selectedOrder.subtotal}</Text>
          </View>

          <View style={styles.totalRow}>
            <Text>Delivery</Text>
            <Text>Rs {selectedOrder.delivery}</Text>
          </View>

          <View style={styles.totalRow}>
            <Text>Tax</Text>
            <Text>Rs {selectedOrder.tax}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.grandText}>Grand Total</Text>
            <Text style={styles.grandAmount}>
              Rs {selectedOrder.total}
            </Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

  // ================= ORDERS LIST =================
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={darkMode ? "#fff" : "#2B2B2B"} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View />
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => {
          const first = item.items?.[0];

          return (
            <View style={styles.card}>
              
              {/* HEADER */}
              <View style={styles.row}>
                <Text style={styles.invoiceId}>{item.invoiceId}</Text>
                <Text style={styles.status}>{item.status}</Text>
              </View>

              {/* PRODUCT */}
              <View style={{ flexDirection: "row", marginTop: 10 }}>
                <Image source={{ uri: first?.image }} style={styles.img} />
                <View style={{ marginLeft: 10 }}>
                  <Text style={{ fontWeight: "700" }}>{first?.name}</Text>
                  <Text>Total Rs {item.total}</Text>
                </View>
              </View>

              {/* TRACKER */}
              <View style={styles.timeline}>
                {steps.map((s, i) => (
                  <View key={i} style={styles.stepRow}>
                    <View
                      style={[
                        styles.dot,
                        i <= stepIndex(item.status) && styles.activeDot,
                      ]}
                    />
                    <Text>{s}</Text>
                  </View>
                ))}
              </View>

              {/* TIMER */}
              {canCancel(item.createdAt) && item.status !== "cancelled" && (
                <Text style={styles.timer}>
                  Cancel available for {Math.floor(getRemainingTime(item.createdAt))}s
                </Text>
              )}

              {/* CANCEL BUTTON */}
              {canCancel(item.createdAt) && item.status !== "cancelled" && (
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => cancelOrder(item.id)}
                >
                  <Text style={{ color: "#fff" }}>Cancel Order</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                onPress={() => setSelectedOrder(item)}
                style={styles.viewBtn}
              >
                <Text style={styles.statusText}>
                  View Invoice
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

/* ================= STYLES ================= */
// ================= DARK MODE STYLES FIX =================
const getStyles = (darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkMode ? '#111' : "#F8FAFC",
    },

    header: {
      paddingTop: 55,
      paddingHorizontal: 20,
      paddingBottom: 15,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    headerTitle: {
      fontSize: 24,
      fontWeight: "800",
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    invoiceHeaderCard: {
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      margin: 16,
      padding: 20,
      borderRadius: 18,
      elevation: 3,
    },

    invoiceId: {
      fontWeight: "800",
      fontSize: 16,
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    invoiceDate: {
      marginTop: 6,
      color: darkMode ? "#D1D5DB" : "#6B7280",
    },

    paymentMethod: {
      marginTop: 8,
      fontWeight: "700",
      color: "#4F46E5",
    },

    statusText: {
      marginTop: 6,
      fontWeight: "800",
      textTransform: "capitalize",
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    invoiceSection: {
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      marginHorizontal: 16,
      marginTop: 12,
      padding: 15,
      borderRadius: 16,
      elevation: 2,
    },

    sectionTitle: {
      fontWeight: "800",
      marginBottom: 10,
      fontSize: 16,
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    text: {
      color: darkMode ? "#D1D5DB" : "#4B5563",
      marginBottom: 5,
    },

    itemRow: {
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: darkMode ? "#374151" : "#E5E7EB",
    },

    itemName: {
      fontWeight: "800",
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    itemQty: {
      color: darkMode ? "#D1D5DB" : "#6B7280",
      marginTop: 2,
    },

    itemPrice: {
      color: "#4F46E5",
      fontWeight: "800",
    },

    totalBox: {
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      margin: 16,
      padding: 18,
      borderRadius: 18,
      elevation: 3,
    },

    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 10,
      
    },

    grandText: {
      fontSize: 16,
      fontWeight: "800",
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    grandAmount: {
      fontSize: 18,
      fontWeight: "900",
      color: "#4F46E5",
    },

    divider: {
      height: 1,
      backgroundColor: darkMode ? "#374151" : "#E5E7EB",
      marginVertical: 10,
    },

    card: {
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      margin: 16,
      padding: 15,
      borderRadius: 18,
      elevation: 2,
    },

    status: {
      fontWeight: "800",
      textTransform: "capitalize",
      color: "#4F46E5",
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
    },

    img: {
      width: 60,
      height: 60,
      borderRadius: 12,
      backgroundColor: "#E5E7EB",
    },

    timeline: {
      marginTop: 15,
    },

    stepRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 6,
    },

    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: darkMode ? "#6B7280" : "#D1D5DB",
      marginRight: 10,
    },

    activeDot: {
      backgroundColor: "#4F46E5",
    },

    cancelBtn: {
      backgroundColor: "#EF4444",
      padding: 12,
      borderRadius: 12,
      marginTop: 10,
      alignItems: "center",
    },

    viewBtn: {
      marginTop: 10,
      alignItems: "center",
    },

    timer: {
      marginTop: 10,
      color: "#DC2626",
      fontWeight: "700",
    },

    total: {
      marginTop: 10,
      fontWeight: "800",
      fontSize: 16,
      color: darkMode ? "#FFFFFF" : "#111827",
    },

    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });