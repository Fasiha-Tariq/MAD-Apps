import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
} from "react-native";

import { addToCartService } from "../services/cartService";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function ProductScreen({ route }) {
  const { user } = useContext(AuthContext);
  const { darkMode } = useContext(ThemeContext);

  const styles = getStyles(darkMode);

  const isAdmin = user?.email === "admin@gmail.com";

  // ================= ROUTE PARAMS =================
  const category = route?.params?.category || "All";
  const subCategory = route?.params?.subCategory || null;

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // ================= FETCH PRODUCTS =================
  const fetchProducts = async () => {
    try {
      const snap = await getDocs(collection(db, "products"));

      setProducts(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================= FILTER =================
  const filtered = products.filter((item) => {
    const matchName = item?.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item?.category === category;

    let matchSub = true;

    // WOMEN / MEN / SALE
    if (
      (category === "Women" ||
        category === "Men" ||
        category === "Sale") &&
      subCategory
    ) {
      matchSub =
        item?.season === subCategory ||
        item?.type === subCategory;
    }

    // FRAGRANCE
    if (category === "Fragrance" && subCategory) {
      matchSub = item?.gender === subCategory;
    }

    // SALE
    const saleFilter =
      category === "Sale" ? item?.discount > 0 : true;

    return (
      matchName &&
      matchCategory &&
      matchSub &&
      saleFilter
    );
  });

  // ================= ADD TO CART =================
  const handleAddToCart = async (item) => {
    try {
      await addToCartService({
        productId: item.id,
        userId: user.uid,
        name: item.name,
        price: item.finalPrice || item.price,
        image: item.image || "",
        description: item.description || "",
      });

      Alert.alert("Success", "Added to cart 🛒");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={darkMode ? "light-content" : "dark-content"}
        backgroundColor={darkMode ? "#111827" : "#F6F7FB"}
      />

      {/* SEARCH */}
      <TextInput
        placeholder="Search products..."
        placeholderTextColor={darkMode ? "#9CA3AF" : "#6B7280"}
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* TITLE */}
      <Text style={styles.title}>
        {category} {subCategory ? `- ${subCategory}` : ""}
      </Text>

      {/* PRODUCTS */}
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* IMAGE */}
            <Image
              source={{ uri: item?.image }}
              style={styles.img}
            />

            {/* NAME */}
            <Text style={styles.name}>{item?.name}</Text>

            {/* PRICE */}
            <Text style={styles.price}>
              Rs {item?.finalPrice ? item.finalPrice : item.price}
            </Text>

            {/* META */}
            <Text style={styles.meta}>
              {item?.category}
              {item?.season ? ` | ${item.season}` : ""}
              {item?.type ? ` | ${item.type}` : ""}
              {item?.fragranceType
                ? ` | ${item.fragranceType}`
                : ""}
            </Text>

            {/* STOCK */}
            <Text
              style={[
                styles.stock,
                {
                  color:
                    item?.stock > 0
                      ? "#10B981"
                      : "#EF4444",
                },
              ]}
            >
              {item?.stock > 0
                ? "In Stock"
                : "Out of Stock"}
            </Text>

            {/* BUTTON */}
            {!isAdmin && (
              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleAddToCart(item)}
                disabled={item?.stock <= 0}
              >
                <Text style={styles.btnText}>
                  Add to Cart
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

// ================= STYLES =================
const getStyles = (darkMode) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: darkMode
        ? '#111'
        : "#F6F7FB",
    },

    search: {
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      margin: 12,
      padding: 14,
      borderRadius: 14,
      elevation: 3,
      color: darkMode ? "#fff" : "#000",
    },

    title: {
      fontSize: 18,
      fontWeight: "800",
      marginLeft: 12,
      marginBottom: 8,
      color: darkMode ? "#fff" : "#111827",
    },

    card: {
      flex: 1,
      backgroundColor: darkMode ? "#1F2937" : "#fff",
      margin: 8,
      borderRadius: 18,
      padding: 10,
      elevation: 4,
    },

    img: {
      height: 140,
      borderRadius: 14,
      backgroundColor: "#E5E7EB",
    },

    name: {
      fontWeight: "800",
      marginTop: 6,
      color: darkMode ? "#fff" : "#111827",
    },

    price: {
      color: "#4F46E5",
      fontWeight: "900",
      marginTop: 4,
    },

    meta: {
      fontSize: 11,
      color: darkMode ? "#D1D5DB" : "#6B7280",
      marginTop: 4,
    },

    stock: {
      fontSize: 11,
      marginTop: 4,
      fontWeight: "600",
    },

    btn: {
      backgroundColor: "#4F46E5",
      padding: 8,
      borderRadius: 10,
      marginTop: 8,
      alignItems: "center",
    },

    btnText: {
      color: "#fff",
      fontWeight: "700",
    },
  });