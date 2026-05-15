import React, { useState, useContext } from "react";
import { ThemeContext } from '../context/ThemeContext';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  StatusBar,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { AuthContext } from "../context/AuthContext";

import { addToCartService } from "../services/cartService";

export default function HomeScreen({ navigation }) {
  const { user, userData } = useContext(AuthContext);

  // ================= STATES =================

  const [search, setSearch] = useState("");
  const { darkMode } = useContext(ThemeContext);
  const styles = getStyles(darkMode);
  const [wishlist, setWishlist] = useState([]);

  // ================= CATEGORIES =================

  const categories = [
    {
      id: 1,
      title: "Women",
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
      sub: ["Summer", "Winter", "Stitched", "Unstitched"],
    },

    {
      id: 2,
      title: "Men",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
      sub: ["Summer", "Winter", "Stitched", "Unstitched"],
    },

    {
      id: 3,
      title: "Fragrance",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      sub: ["Men", "Women"],
    },

    {
      id: 4,
      title: "Sale",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      sub: ["Discounted Products"],
    },
  ];

  // ================= TRENDING PRODUCTS =================

  const products = [
    {
      id: "1",
      name: "Elegant Dress",
      price: 4500,
      image:
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: "2",
      name: "Men Jacket",
      price: 5200,
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: "3",
      name: "Luxury Perfume",
      price: 6200,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
    },

    {
      id: "4",
      name: "Winter Coat",
      price: 7800,
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // ================= SEARCH FILTER =================

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  // ================= ADD TO CART =================

  const handleAddToCart = async (item) => {
    try {
      await addToCartService({
        productId: item.id,
        userId: user.uid,
        name: item.name,
        price: item.price,
        image: item.image,
      });

      Alert.alert("Success", "Added to cart 🛒");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // ================= WISHLIST =================

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= HEADER ================= */}

        <View style={styles.headerContainer}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Welcome Back</Text>

            <Text style={styles.username}>
              {user?.username || "Smart Shopper"}
            </Text>

            <Text style={styles.subGreeting}>
              Discover premium fashion today ✨
            </Text>
          </View>

          <View style={styles.rightIcons}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate("Checkout")}
            >
              <Ionicons name="card-outline" size={22} color="#111827" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => navigation.navigate("Cart")}
            >
              <Ionicons name="cart-outline" size={24} color="#111827" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= SEARCH ================= */}

        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#6B7280" />

          <TextInput
            placeholder="Search products..."
            value={search}
            onChangeText={setSearch}
            style={styles.input}
          />
        </View>

        {/* ================= BANNER ================= */}

        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>Mega Fashion Sale</Text>

          <Text style={styles.bannerSub}>Up to 70% OFF</Text>
        </View>

        {/* ================= CATEGORIES ================= */}

        <Text style={styles.sectionTitle}>Shop Categories</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 15,
          }}
        >
          {categories.map((item) => (
            <View key={item.id} style={styles.categoryCard}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() =>
                  navigation.navigate("Products", {
                    category: item.title,
                  })
                }
              >
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={styles.categoryImage}
                />

                <View style={styles.overlay}>
                  <Text style={styles.categoryTitle}>{item.title}</Text>
                </View>
              </TouchableOpacity>

              {/* SUB CATEGORIES */}

              <View style={styles.subContainer}>
                {item.sub.map((sub, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.subBtn}
                    onPress={() =>
                      navigation.navigate("Products", {
                        category: item.title,
                        subCategory: sub,
                      })
                    }
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Ionicons name="sparkles" size={14} color="#4338CA" />

                      <Text
                        style={[
                          styles.subText,
                          {
                            marginLeft: 5,
                          },
                        ]}
                      >
                        {sub}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>

        {/* ================= TRENDING PRODUCTS ================= */}

        <Text style={styles.sectionTitle}>Trending Products</Text>

        <View style={styles.grid}>
          {filtered.map((item) => (
            <View key={item.id} style={styles.card}>
              {/* PRODUCT IMAGE */}

              <Image
                source={{
                  uri: item.image,
                }}
                style={styles.img}
                resizeMode="cover"
              />

              {/* FAVORITE BUTTON */}

              <TouchableOpacity
                style={styles.heartBtn}
                onPress={() => toggleWishlist(item.id)}
              >
                <Ionicons
                  name={wishlist.includes(item.id) ? "heart" : "heart-outline"}
                  size={20}
                  color="red"
                />
              </TouchableOpacity>

              {/* PRODUCT NAME */}

              <Text style={styles.pName}>{item.name}</Text>

              {/* PRICE */}

              <Text style={styles.price}>Rs {item.price}</Text>

              {/* BUTTON */}

              <TouchableOpacity
                style={styles.btn}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.btnText}>Add To Cart</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

// ================= STYLES =================
const getStyles = (darkMode) =>
  StyleSheet.create({
   
    container: {
      flex: 1,
      backgroundColor: darkMode ? '#111' : '#fff',
    },

    text: {
      color: darkMode ? '#fff' : '#000',
      fontSize: 20,
    },

  headerContainer: {
    marginTop: 50,
    marginHorizontal: 20,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    flex: 1,
  },

  greeting: {
    fontSize: 15,
    color: darkMode ? "#D1D5DB" : "#6B7280",
    fontWeight: "500",
  },

  username: {
    fontSize: 28,
    fontWeight: "800",
     color: darkMode ? "#FFFFFF" : "#111827",
    marginTop: 2,
  },

  subGreeting: {
    marginTop: 4,
    fontSize: 14,
    color: "#9CA3AF",
  },

  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBtn: {
    width: 48,
    height: 48,
    
    backgroundColor: "#FFFFFF",

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 16,

    marginLeft: 10,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 4,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 2,
  },

  input: {
    marginLeft: 10,
    flex: 1,
    fontSize: 15,
  },

  banner: {
    margin: 20,
    backgroundColor: "#4F46E5",
    borderRadius: 22,
    padding: 25,
  },

  bannerTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  bannerSub: {
    color: "#E0E7FF",
    marginTop: 6,
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: darkMode ? "#fff" : "#111827",
    marginHorizontal: 20,
    marginBottom: 15,
  },

  categoryCard: {
    width: 240,
    marginRight: 16,
    marginBottom: 10,
  },

  categoryImage: {
    width: "100%",
    height: 150,
    borderRadius: 22,
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 15,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  categoryTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },

  subContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  // ================= SUB CATEGORY BUTTON =================

  subBtn: {
    backgroundColor: "#EEF2FF",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 30,

    marginRight: 10,
    marginBottom: 10,

    borderWidth: 1,
    borderColor: "#C7D2FE",

    shadowColor: "#4F46E5",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 2,
  },

  subText: {
    color: "#4338CA",
    fontWeight: "700",
    fontSize: 13,
    letterSpacing: 0.3,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: darkMode ? "#1F2937" : "#fff",
    width: "48%",
    borderRadius: 20,
    padding: 10,
    marginBottom: 18,
    elevation: 3,
  },

  img: {
    width: "100%",
    height: 160,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
  },

  heartBtn: {
    position: "absolute",
    top: 18,
    right: 18,
     backgroundColor: darkMode ? "#374151" : "#fff",
    padding: 7,
    borderRadius: 20,
    elevation: 4,
  },

  pName: {
    fontSize: 16,
    fontWeight: "700",
    color: darkMode ? "#fff" : "#111827",
    marginTop: 10,
  },

  price: {
    color: "#4F46E5",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 5,
  },

  btn: {
    backgroundColor: "#4F46E5",
    paddingVertical: 10,
    borderRadius: 12,
    marginTop: 10,
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
});