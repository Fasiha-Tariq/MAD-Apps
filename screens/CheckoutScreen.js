import React, { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from "react-native";

import {
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  addDoc,
  collection,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";

import { AuthContext } from "../context/AuthContext";
import { subscribeCartItems } from "../services/cartService";

export default function CheckoutScreen({ navigation }) {
  const { user } = useContext(AuthContext);

  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { darkMode } = useContext(ThemeContext);
  const styles = getStyles(darkMode);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("COD");

  const [voucher, setVoucher] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherUsed, setVoucherUsed] = useState(false);

  const [placing, setPlacing] = useState(false);

  const [invoice, setInvoice] = useState("");
  const [success, setSuccess] = useState(false);
const [jazzModal, setJazzModal] = useState(false);

const [jazzNumber, setJazzNumber] = useState("");

const [cnic, setCnic] = useState("");
  // REALTIME CART
  useEffect(() => {
    if (!user?.uid) return;

    const unsub = subscribeCartItems(user.uid, (items) => {
      setCart(Array.isArray(items) ? items : []);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  const safeCart = Array.isArray(cart) ? cart : [];

  // TOTALS
  const subtotal = safeCart.reduce(
    (sum, item) =>
      sum + (item.price || 0) * (item.quantity || 1),
    0
  );

const hasItems = safeCart.length > 0;

const delivery = hasItems ? 200 : 0;
const tax = hasItems ? Math.round(subtotal * 0.05) : 0;
const total = Math.max(subtotal + delivery + tax - discount, 0);

  // APPLY VOUCHER
  const applyVoucher = () => {
    if (voucherUsed) {
      Alert.alert(
        "Already Applied",
        "Only one voucher allowed"
      );
      return;
    }

    if (voucher === "SAVE10") {
      setDiscount(500);
      setVoucherUsed(true);

      Alert.alert("Success", "SAVE10 Applied");
    } else if (voucher === "FREESHIP") {
      setDiscount(delivery);
      setVoucherUsed(true);

      Alert.alert("Success", "Free Shipping Applied");
    } else {
      setDiscount(0);
      setVoucherUsed(false);

      Alert.alert("Invalid", "Voucher Invalid");
    }
  };

  // INCREASE QUANTITY
  const increaseQty = async (cartId) => {
    try {
      const item = safeCart.find(
        (i) => i.cartId === cartId
      );

      if (!item) return;

      await updateDoc(doc(db, "cart", cartId), {
        quantity: item.quantity + 1,
      });
    } catch (e) {
      console.log(e);

      Alert.alert("Error", e.message);
    }
  };

  // DECREASE QUANTITY
  const decreaseQty = async (cartId) => {
    try {
      const item = safeCart.find(
        (i) => i.cartId === cartId
      );

      if (!item) return;

      const newQty = item.quantity - 1;

      await updateDoc(doc(db, "cart", cartId), {
        quantity: newQty > 1 ? newQty : 1,
      });
    } catch (e) {
      console.log(e);

      Alert.alert("Error", e.message);
    }
  };
  const resetCheckout = () => {
  setName("");
  setAddress("");
  setPayment("COD");

  setVoucher("");
  setDiscount(0);
  setVoucherUsed(false);

  setJazzNumber("");
  setCnic("");
  setJazzModal(false);
};

  // PLACE ORDER
  const placeOrder = async () => {
    if (!name || !address) {
  Alert.alert(
    "Missing Info",
    "Please fill all fields"
  );
  return;
}
// JAZZCASH VALIDATION
if (payment === "JazzCash") {

  if (!jazzNumber || !cnic) {
    Alert.alert(
      "Missing Details",
      "Please enter JazzCash details"
    );
    return;
  }

  if (jazzNumber.length !== 11) {
    Alert.alert(
      "Invalid Number",
      "Enter valid JazzCash number"
    );
    return;
  }

  if (cnic.length !== 13) {
    Alert.alert(
      "Invalid CNIC",
      "Enter valid CNIC"
    );
    return;
  }}

    if (safeCart.length === 0) {
      Alert.alert(
        "Cart Empty",
        "Add items first"
      );
      return;
    }

    try {
      setPlacing(true);

      const id = `INV-${Date.now()}`;

      const order = {
        invoiceId: id,
        customer: name,
        address,

        items: safeCart.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),

        totalItems: safeCart.length,
        paymentMethod: payment,

        subtotal,
        delivery,
        tax,
        discount,
        total,

        orderDate: new Date().toLocaleDateString(),
        createdAt: new Date(),

        status: "pending",
        userId: user.uid,
      };
    
      // SAVE ORDER
      await addDoc(collection(db, "orders"), order);

      // DELETE CART ITEMS
      for (const item of safeCart) {
        if (item?.cartId) {
          await deleteDoc(
            doc(db, "cart", item.cartId)
          );
        }
      }

      setInvoice(id);
      setSuccess(true);
      resetCheckout();
    } catch (e) {
      console.log(e);

      Alert.alert("Error", e.message);
    } finally {
      setPlacing(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#800020"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="chevron-back"
            size={24}
            color={darkMode ? "#fff" : "#2B2B2B"}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Checkout
        </Text>

        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingBottom: 140,
        }}
      >

        {/* ADDRESS */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            Delivery Address
          </Text>

          <TextInput
            placeholder="Full Name"
            placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            value={name}
            onChangeText={setName}
            style={styles.input}
          />

          <TextInput
            placeholder="Delivery Address"
            placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
            value={address}
            onChangeText={setAddress}
            multiline
            style={[
              styles.input,
              { height: 80 },
            ]}
          />
        </View>

        {/* SHIPPING */}
        <View style={styles.optionCard}>
          <View style={styles.optionLeft}>
            <MaterialCommunityIcons
              name="truck-fast-outline"
              size={22}
              color="#4F46E5"
            />

            <Text style={styles.optionText}>
              Shipping Option
            </Text>
          </View>

          <Text style={styles.shippingText}>
            Standard
          </Text>
        </View>

        {/* DELIVERY */}
        <View style={styles.deliveryBox}>
          <Ionicons
            name="time-outline"
            size={20}
            color="#4F46E5"
          />

          <View style={{ marginLeft: 10 }}>
            <Text style={styles.deliveryTitle}>
              Estimated Delivery
            </Text>

            <Text style={styles.deliverySub}>
              Tomorrow, 4PM - 7PM
            </Text>
          </View>
        </View>

        {/* PAYMENT */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            Payment Method
          </Text>

          {["COD", "JazzCash"].map((m) => (
            <TouchableOpacity
              key={m}
              style={styles.paymentBox}
              onPress={() => {
  setPayment(m);

  if (m === "JazzCash") {
    setJazzModal(true);
  
}}}
            >
              <View style={styles.paymentLeft}>
                <View style={styles.paymentIcon}>
                  <Ionicons
                    name={
                      m === "COD"
                        ? "cash-outline"
                        : "wallet-outline"
                    }
                    size={20}
                    color="#4F46E5"
                  />
                </View>

                <Text style={styles.paymentText}>
                  {m}
                </Text>
              </View>

              <View
                style={[
                  styles.radioOuter,
                  payment === m &&
                    styles.radioOuterActive,
                ]}
              >
                {payment === m && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ORDER ITEMS */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            Order Items
          </Text>

          {safeCart.map((item, i) => (
            <View
              key={i}
              style={styles.productCard}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.productImage}
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.productName}>
                  {item.name}
                </Text>

                <Text style={styles.productPrice}>
                  Rs {item.price}
                </Text>

                {/* QUANTITY */}
                <View style={styles.qtyContainer}>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      decreaseQty(item.cartId)
                    }
                  >
                    <Text style={styles.qtyBtnText}>
                      -
                    </Text>
                  </TouchableOpacity>

                  <Text style={styles.qtyText}>
                    {item.quantity}
                  </Text>

                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() =>
                      increaseQty(item.cartId)
                    }
                  >
                    <Text style={styles.qtyBtnText}>
                      +
                    </Text>
                  </TouchableOpacity>

                </View>
              </View>
            </View>
          ))}
        </View>

        {/* VOUCHER */}
        <View style={styles.card}>
          <Text style={styles.cardHeading}>
            Apply Voucher
          </Text>

          <View style={styles.voucherInputRow}>
            <TextInput
              placeholder="Enter voucher"
              placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
              value={voucher}
              onChangeText={setVoucher}
              style={styles.voucherInput}
            />

            <TouchableOpacity
              style={styles.applyBtn}
              onPress={applyVoucher}
            >
              <Text style={styles.applyText}>
                Apply
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* BILL */}
        <View style={styles.card}>

          <View style={styles.billRow}>
            <Text>Subtotal</Text>
            <Text>Rs {subtotal}</Text>
          </View>

          <View style={styles.billRow}>
            <Text>Delivery</Text>
            <Text>Rs {delivery}</Text>
          </View>

          <View style={styles.billRow}>
            <Text>Tax</Text>
            <Text>Rs {tax}</Text>
          </View>

          <View style={styles.billRow}>
            <Text>Discount</Text>
            <Text>- Rs {discount}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.billRow}>
            <Text style={styles.totalText}>
              Total
            </Text>

            <Text style={styles.totalPrice}>
              Rs {total}
            </Text>
          </View>
        </View>

      </ScrollView>

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.orderBtn}
          onPress={placeOrder}
        >
          {placing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.orderBtnText}>
              Place Order
            </Text>
          )}
        </TouchableOpacity>
      </View>
{/* JAZZCASH MODAL */}
<Modal
  visible={jazzModal}
  transparent
  animationType="slide"
>
  <View style={styles.modal}>
    <View style={styles.box}>

      <Ionicons
        name="wallet"
        size={60}
        color="#4F46E5"
      />

      <Text style={styles.successTitle}>
        JazzCash Payment
      </Text>

  <TextInput
  placeholder="03XXXXXXXXX"
  placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
  keyboardType="phone-pad"
  value={jazzNumber}
  onChangeText={setJazzNumber}
  maxLength={11}
  style={styles.input}
/>

      <TextInput
        placeholder="CNIC Number"
        placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
        keyboardType="number-pad"
        value={cnic}
        onChangeText={setCnic}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.continueBtn}
        onPress={() => {
          if (!jazzNumber || !cnic) {
            Alert.alert(
              "Missing",
              "Fill all details"
            );
            return;
          }

          setJazzModal(false);

          Alert.alert(
            "JazzCash Linked",
            "Payment account added successfully"
          );
        }}
      >
        <Text style={styles.continueText}>
          Confirm Payment
        </Text>
      </TouchableOpacity>
  
<TouchableOpacity
  style={styles.backBtn}
  onPress={() => {
    setJazzModal(false);
    setJazzNumber("");
    setCnic("");
  }}
>
  <Text style={styles.backBtnText}>Back</Text>
</TouchableOpacity>

    </View>
  </View>
</Modal>
      {/* SUCCESS MODAL */}
      <Modal
        visible={success}
        transparent
        animationType="fade"
      >
        <View style={styles.modal}>
          <View style={styles.box}>

            <Ionicons
              name="checkmark-circle"
              size={80}
              color="#4F46E5"
            />

            <Text style={styles.successTitle}>
              Order Placed Successfully
            </Text>

            <Text style={styles.invoice}>
              {invoice}
            </Text>

            <TouchableOpacity
              style={styles.continueBtn}
              onPress={() => {
                setSuccess(false);

                navigation.navigate(
                  "OrdersScreen"
                );
              }}
            >
              <Text style={styles.continueText}>
                View Orders
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

    </View>
  );
}


const getStyles = (darkMode) =>
  StyleSheet.create({
  // ================= MAIN =================
  container: {
    flex: 1,
    backgroundColor: darkMode ? '#111' : "#F8FAFC",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // ================= HEADER =================
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: darkMode ? "#fff" : "#111827",
  },

  // ================= CARDS =================
  card: {
    backgroundColor: darkMode ? "#1F2937" : "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 22,
    padding: 18,
    elevation: 2,
  },

  cardHeading: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 15,
    color: darkMode ? "#fff" : "#111827",
  },

  optionCard: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  optionText: {
    marginLeft: 10,
    fontWeight: "600",
    fontSize: 15,
    color: "#111827",
  },

  shippingText: {
    color: "#6B7280",
    fontWeight: "600",
  },

  // ================= INPUTS =================
  input: {
    backgroundColor: darkMode ? "#374151" : "#F1F5F9",
color: darkMode ? "#fff" : "#111827",
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 14,
    marginBottom: 12,
  },

  voucherInputRow: {
    flexDirection: "row",
  },

  voucherInput: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    borderRadius: 14,
    paddingHorizontal: 15,
    marginRight: 10,
  },

  applyBtn: {
    backgroundColor: "#4F46E5",
    borderRadius: 14,
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  applyText: {
    color: "#fff",
    fontWeight: "700",
  },

  // ================= DELIVERY =================
  deliveryBox: {
   backgroundColor:  "#fff",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  deliveryTitle: {
    fontWeight: "700",
    color: "#111827",
  },

  deliverySub: {
    color: "#6B7280",
    marginTop: 3,
  },

  // ================= PAYMENT =================
  paymentBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    color: darkMode ? "#fff" : "#111827",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  paymentText: {
    fontSize: 15,
    fontWeight: "600",
    color: darkMode ? "#fff" : "#111827",
  },

  // ================= RADIO =================
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    justifyContent: "center",
    alignItems: "center",
  },

  radioOuterActive: {
    borderColor: "#4F46E5",
  },

  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4F46E5",
  },

  // ================= PRODUCT =================
  productCard: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },

  productImage: {
    width: 90,
    height: 90,
    borderRadius: 18,
    marginRight: 14,
    backgroundColor: darkMode ? "#374151" : "#E5E7EB",
  },

  productName: {
    fontSize: 15,
    fontWeight: "700",
    color: darkMode ? "#fff" : "#111827",
    marginBottom: 6,
  },

  productPrice: {
    fontWeight: "700",
    color: "#4F46E5",
    fontSize: 15,
  },

  // ================= QUANTITY =================
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: darkMode ? "#4F46E5" : "#4F46E5",
    justifyContent: "center",
    alignItems: "center",
  },

  qtyBtnText: {
    color: darkMode ? "#fff" : "#111827",
    fontSize: 18,
    fontWeight: "700",
  },

  qtyText: {
    marginHorizontal: 15,
    fontWeight: "700",
    fontSize: 15,
    color: darkMode ? "#fff" : "#111827",
  },

  // ================= BILL =================
  billRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    color: darkMode ? "#fff" : "#111827",
    marginBottom: 12,
  },

  divider: {
    height: 1,
    backgroundColor: darkMode ? "#374151" : "#E5E7EB",
    marginVertical: 10,
  },

  totalText: {
    fontSize: 17,
    fontWeight: "700",
    color: darkMode ? "#fff" : "#111827",
  },

  totalPrice: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4F46E5",
  },

  // ================= BUTTONS =================
  backBtn: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#4F46E5",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 70,
    alignItems: "center",
  },

  backBtnText: {
    color: "#4F46E5",
    fontWeight: "700",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: 1,
    backgroundColor: darkMode ? "#1F2937" : "#fff",
borderColor: darkMode ? "#374151" : "#E5E7EB",
    
  },

  orderBtn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  orderBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  // ================= MODAL =================
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    width: "85%",
    backgroundColor: darkMode ? "#1F2937" : "#fff",
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
  },

  successTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 14,
    color: darkMode ? "#fff" : "#111827",
  },

  invoice: {
    marginTop: 5,
    color: "#4F46E5",
    fontWeight: "700",
    fontSize: 16,
  },

  continueBtn: {
    backgroundColor: "#4F46E5",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 25,
  },

  continueText: {
    color: "#fff",
    fontWeight: "700",
  },
});
