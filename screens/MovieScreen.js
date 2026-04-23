import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  Pressable,
  ImageBackground
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function MovieScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const user = auth.currentUser;

  const fetchMovies = async () => {
    try {
      const res = await fetch("https://reactnative.dev/movies.json");
      const json = await res.json();

      let list = [];
      for (let i = 0; i < 4; i++) {
        list = list.concat(json.movies);
      }

      const finalList = list.slice(0, 5).map((m, index) => ({
        ...m,
        id: index.toString(),
        liked: false,
        poster: `https://picsum.photos/200/300?random=${index}`,
        description:
          "This is a popular movie loved by audiences worldwide. It has great story, acting and visuals."
      }));

      setMovies(finalList);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // ❤️ LIKE
  const toggleLike = (id) => {
    const updated = movies.map(item =>
      item.id === id ? { ...item, liked: !item.liked } : item
    );
    setMovies(updated);
  };

  // 🔍 SEARCH
  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  // 🎬 MODAL
  const openModal = (movie) => {
    setSelectedMovie(movie);
    setModalVisible(true);
  };

  // 🚪 LOGOUT
  const logout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.text}>Loading Movies...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("../assets/image.png")}
      style={styles.bg}
    >
      <View style={styles.overlay}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>🎬 Movies</Text>
          </View>

          <TouchableOpacity onPress={logout}>
            <Ionicons name="log-out-outline" size={28} color="red" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <TextInput
          placeholder="Search movies..."
          placeholderTextColor="#555"
          value={search}
          onChangeText={setSearch}
          style={styles.search}
        />

        {/* LIST */}
        <FlatList
          data={filteredMovies}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => openModal(item)}
            >

              <Image source={{ uri: item.poster }} style={styles.image} />

              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.movieTitle}>
                  {index + 1}. {item.title}
                </Text>
                <Text style={styles.year}>{item.releaseYear}</Text>
              </View>

              <TouchableOpacity onPress={() => toggleLike(item.id)}>
                <Ionicons
                  name={item.liked ? "heart" : "heart-outline"}
                  size={24}
                  color="red"
                />
              </TouchableOpacity>

            </TouchableOpacity>
          )}
        />

        {/* MODAL */}
        <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={styles.modalContainer}>
            <View style={styles.modalBox}>

              {selectedMovie && (
                <>
                  <Image
                    source={{ uri: selectedMovie.poster }}
                    style={styles.modalImage}
                  />

                  <Text style={styles.modalTitle}>
                    {selectedMovie.title}
                  </Text>

                  <Text style={styles.modalText}>
                    Release Year: {selectedMovie.releaseYear}
                  </Text>

                  <Text style={styles.modalText}>
                    {selectedMovie.description}
                  </Text>
                </>
              )}

              <Pressable
                style={styles.closeBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  Close
                </Text>
              </Pressable>

            </View>
          </View>
        </Modal>

      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  bg: {
    flex: 1
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: 15
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black"
  },

  email: {
    fontSize: 12,
    color: "#333"
  },

  search: {
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    color: "black"
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  text: {
    color: "white",
    marginTop: 10
  },

  card: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.4)",
    padding: 10,
    marginBottom: 10,
    borderRadius: 12,
    alignItems: "center"
  },

  image: {
    width: 60,
    height: 80,
    borderRadius: 8
  },

  movieTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black"
  },

  year: {
    color: "#333"
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center"
  },

  modalBox: {
    width: "85%",
    backgroundColor: "#9e6b85f3",
    padding: 20,
    borderRadius: 15,
    alignItems: "center"
  },

  modalImage: {
    width: 120,
    height: 160,
    borderRadius: 10,
    marginBottom: 10
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 5
  },

  modalText: {
    textAlign: "center",
    marginBottom: 5
  },

  closeBtn: {
    marginTop: 10,
    backgroundColor: "#a32169",
    padding: 10,
    borderRadius: 10
  }
});