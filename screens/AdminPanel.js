import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
  Image,
  ScrollView,
} from "react-native";

import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { Formik } from "formik";
import { Ionicons } from "@expo/vector-icons";

import { auth, db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

import { signOut } from "firebase/auth";

export default function AdminPanel({ navigation }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [activeTab, setActiveTab] = useState("Women");

  const [season, setSeason] = useState("Summer");
  const [type, setType] = useState("Stitched");
  const [gender, setGender] = useState("Men");

  const [editingId, setEditingId] = useState(null);
  const [formKey, setFormKey] = useState(0);

  const tabs = ["Women", "Men", "Fragrance", "Sale", "Orders"];

  // ================= FETCH =================
  const fetchProducts = async () => {
    const snap = await getDocs(collection(db, "products"));
    setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  };

  const fetchOrders = async () => {
    const snap = await getDocs(collection(db, "orders"));
    setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // ================= LOGOUT =================
  const handleLogout = async () => {
    await signOut(auth);
    navigation.replace("Auth");
  };

  // ================= IMAGE =================
  const pickImage = async (setFieldValue) => {
    const res = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!res.canceled) {
      setFieldValue("image", res.assets[0].uri);
    }
  };

  // ================= ADD =================
  const addProduct = async (values, resetForm) => {
  let price = Number(values.price);
  let discount = Number(values.discount || 0);

  // APPLY DISCOUNT ONLY FOR SALE
  let finalPrice =
    activeTab === "Sale"
      ? price - (price * discount) / 100
      : price;

  await addDoc(collection(db, "products"), {
    ...values,
    category: activeTab,
    price,
    discount: activeTab === "Sale" ? discount : 0,
    finalPrice,
    season: activeTab !== "Fragrance" ? season : null,
    type: activeTab !== "Fragrance" ? type : null,
    gender: activeTab === "Fragrance" ? gender : null,
  });

  resetForm();
  setFormKey((p) => p + 1);
  fetchProducts();
};
  // ================= DELETE =================
  const deleteProduct = async (id) => {
    Alert.alert("Delete", "Are you sure?", [
      { text: "Cancel" },
      {
        text: "Delete",
        onPress: async () => {
          await deleteDoc(doc(db, "products", id));
          fetchProducts();
        },
        style: "destructive",
      },
    ]);
  };

  // ================= EDIT LOAD =================
  const startEdit = (item) => {
    setEditingId(item.id);
    setSeason(item.season || "Summer");
    setType(item.type || "Stitched");
    setGender(item.gender || "Men");
  };

  // ================= UPDATE =================
  const updateProduct = async (values, resetForm) => {
  let price = Number(values.price);
  let discount = Number(values.discount || 0);

  let finalPrice =
    activeTab === "Sale"
      ? price - (price * discount) / 100
      : price;

  await updateDoc(doc(db, "products", editingId), {
    ...values,
    category: activeTab,
    price,
    discount: activeTab === "Sale" ? discount : 0,
    finalPrice,
    season: activeTab !== "Fragrance" ? season : null,
    type: activeTab !== "Fragrance" ? type : null,
    gender: activeTab === "Fragrance" ? gender : null,
  });

  setEditingId(null);
  resetForm();
  fetchProducts();
};

  const filtered = products.filter((p) => p.category === activeTab);

  // ================= UI =================
  return (
    <SafeAreaView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Admin Panel</Text>
        <TouchableOpacity onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={26} color="red" />
        </TouchableOpacity>
      </View>

     <View style={styles.tabContainer}>
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {tabs.map((t) => (
      <TouchableOpacity
        key={t}
        onPress={() => setActiveTab(t)}
        style={[
          styles.tabBtn,
          activeTab === t && styles.activeTabBtn,
        ]}
      >
        <Text
          style={[
            styles.tabText,
            activeTab === t && styles.activeTabText,
          ]}
        >
          {t}
        </Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>

     {activeTab === "Orders" ? (
  <FlatList
    data={orders}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ padding: 12 }}
    renderItem={({ item }) => (
      <View style={styles.orderCard}>

        {/* TOP ROW */}
        <View style={styles.orderTopRow}>
          <Text style={styles.orderId}>
            Order #{item.invoiceId || item.id}
          </Text>

          <View
            style={[
              styles.statusBadge,
              item.status === "delivered"
                ? styles.delivered
                : item.status === "cancelled"
                ? styles.cancelled
                : styles.pending,
            ]}
          >
            <Text style={styles.statusText}>
              {item.status || "pending"}
            </Text>
          </View>
        </View>

        {/* CUSTOMER */}
        <Text style={styles.customerText}>
          👤 {item.customer || "Unknown Customer"}
        </Text>

        {/* TOTAL */}
        <View style={styles.orderBottomRow}>
          <Text style={styles.totalText}>
            💰 Rs {item.total || 0}
          </Text>

          
        </View>

      </View>
    )}
  />
) : (
  // your existing product UI
  <>
          {/* FORM */}
          <Formik
            key={formKey}
            initialValues={{
              name: "",
              price: "",
              description: "",
              stock: "",
              image: "",
            }}
            onSubmit={(values, { resetForm }) =>
              editingId
                ? updateProduct(values, resetForm)
                : addProduct(values, resetForm)
            }
          >
            {({ handleChange, handleSubmit, setFieldValue }) => (
              <View style={styles.form}>

                <TextInput
                  placeholder="Product Name"
                  style={styles.input}
                  onChangeText={handleChange("name")}
                />

                <TextInput
                  placeholder="Price"
                  style={styles.input}
                  keyboardType="numeric"
                  onChangeText={handleChange("price")}
                />

                <TextInput
                  placeholder="Description"
                  style={styles.input}
                  onChangeText={handleChange("description")}
                />

                <TextInput
                  placeholder="Stock"
                  style={styles.input}
                  keyboardType="numeric"
                  onChangeText={handleChange("stock")}
                />

                {/* PICKERS */}
                {(activeTab === "Men" || activeTab === "Women") && (
                  <>
                    <Text>Season</Text>
                    <Picker selectedValue={season} onValueChange={setSeason}>
                      <Picker.Item label="Summer" value="Summer" />
                      <Picker.Item label="Winter" value="Winter" />
                    </Picker>

                    <Text>Type</Text>
                    <Picker selectedValue={type} onValueChange={setType}>
                      <Picker.Item label="Stitched" value="Stitched" />
                      <Picker.Item label="Unstitched" value="Unstitched" />
                    </Picker>
                  </>
                )}

                {activeTab === "Fragrance" && (
                  <>
                    <Text>Gender</Text>
                    <Picker selectedValue={gender} onValueChange={setGender}>
                      <Picker.Item label="Men" value="Men" />
                      <Picker.Item label="Women" value="Women" />
                    </Picker>
                  </>
                )}
                {activeTab === "Sale" && (
  <>
    

    <TextInput
      placeholder="Enter discount %"
      style={styles.input}
      keyboardType="numeric"
      onChangeText={handleChange("discount")}
    />
  </>
)}
                <TouchableOpacity
                  style={styles.imageBtn}
                  onPress={() => pickImage(setFieldValue)}
                >
                  <Text style={{ color: "#fff" }}>Pick Image</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit}>
                  <Text style={{ color: "#fff" }}>
                    {editingId ? "Update Product" : "Add Product"}
                  </Text>
                </TouchableOpacity>

              </View>
            )}
          </Formik>

          {/* ================= PRODUCTS ================= */}
          <FlatList
            data={filtered}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => (
              <View style={styles.productCard}>

                <Image source={{ uri: item.image }} style={styles.img} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>Rs {item.price}</Text>

                  <View style={styles.iconRow}>
                    <TouchableOpacity onPress={() => startEdit(item)}>
                      <Ionicons name="create-outline" size={22} color="blue" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => deleteProduct(item.id)}>
                      <Ionicons name="trash-outline" size={22} color="red" />
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            )}
          />
        </>
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#fff",
    elevation: 3,
  },

  title: { fontSize: 22, fontWeight: "800" },

 tabContainer: {
  backgroundColor: "#fff",
  paddingVertical: 10,
  paddingHorizontal: 10,
  elevation: 3,
},

tabBtn: {
  paddingVertical: 8,
  paddingHorizontal: 18,
  borderRadius: 25,
  backgroundColor: "#F3F4F6",
  marginRight: 10,
},

activeTabBtn: {
  backgroundColor: "#4F46E5",
},

tabText: {
  color: "#111",
  fontWeight: "600",
},

activeTabText: {
  color: "#fff",
},

/* ================= ORDERS ================= */

orderCard: {
  backgroundColor: "#fff",
  padding: 15,
  borderRadius: 15,
  marginBottom: 12,
  elevation: 4,
  borderLeftWidth: 5,
  borderLeftColor: "#4F46E5",
},

orderTopRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 8,
},

orderId: {
  fontWeight: "800",
  fontSize: 14,
  color: "#111",
},

customerText: {
  fontSize: 14,
  color: "#374151",
  marginBottom: 10,
},

orderBottomRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

totalText: {
  fontSize: 15,
  fontWeight: "800",
  color: "#4F46E5",
},

dateText: {
  fontSize: 12,
  color: "#6B7280",
},

statusBadge: {
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 20,
},

statusText: {
  fontSize: 12,
  fontWeight: "700",
  color: "#fff",
},

pending: {
  backgroundColor: "#F59E0B",
},

delivered: {
  backgroundColor: "#10B981",
},

cancelled: {
  backgroundColor: "#EF4444",
},

  form: {
    backgroundColor: "#fff",
    margin: 10,
    padding: 15,
    borderRadius: 15,
  },

  input: {
    backgroundColor: "#F3F4F6",
    marginBottom: 10,
    padding: 10,
    borderRadius: 10,
  },

  imageBtn: {
    backgroundColor: "#111",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  saveBtn: {
    backgroundColor: "#4F46E5",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },

  productCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 10,
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  img: { width: 60, height: 60, borderRadius: 10, marginRight: 10 },

  name: { fontWeight: "700" },

  price: { color: "#4F46E5", fontWeight: "700" },

  iconRow: {
    flexDirection: "row",
    gap: 15,
    marginTop: 5,
  },
});