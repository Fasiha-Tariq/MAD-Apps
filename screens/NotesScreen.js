import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ImageBackground
} from "react-native";

import { auth, db } from "../firebaseConfig";
import { signOut } from "firebase/auth";

import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  where
} from "firebase/firestore";

import { Ionicons } from "@expo/vector-icons";

export default function NotesScreen({ navigation }) {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const user = auth.currentUser;

  // 🚨 SAFETY CHECK
  if (!user) {
    navigation.replace("Login");
  }

  // 🔄 REAL-TIME USER NOTES ONLY
  useEffect(() => {
    const q = query(
      collection(db, "notes"),
      where("userId", "==", user?.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setNotes(data);
    });

    return () => unsubscribe();
  }, []);

  // ➕ ADD NOTE (USER-BASED)
  const addNote = async () => {
    try {
      if (!note.trim()) {
        Alert.alert("Error", "Please write a note");
        return;
      }

      await addDoc(collection(db, "notes"), {
        text: note,
        liked: false,
        userId: user.uid,      // ⭐ IMPORTANT FIX
        userEmail: user.email,
        createdAt: new Date()
      });

      setNote("");

    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // 🗑 DELETE
  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
  };

  // ❤️ LIKE
  const toggleLike = async (id, current) => {
    await updateDoc(doc(db, "notes", id), {
      liked: !current
    });
  };

  // 🚪 LOGOUT
  const logout = async () => {
    await signOut(auth);
    navigation.replace("Login");
  };

  return (
    <ImageBackground
      resizeMode="cover"
      source={require("../assets/image.png")}
      style={styles.bg}
    >
      <View style={styles.overlay}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Notes</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>

          <TouchableOpacity onPress={logout}>
            <Ionicons name="log-out-outline" size={28} color="red" />
          </TouchableOpacity>
        </View>

        {/* INPUT */}
        <TextInput
          placeholder="Write a note..."
          placeholderTextColor="#555"
          value={note}
          onChangeText={setNote}
          style={styles.input}
        />

        {/* BUTTONS */}
        <TouchableOpacity style={styles.addBtn} onPress={addNote}>
          <Text style={styles.addText}>Add Note</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.movieBtn}
          onPress={() => navigation.navigate("Movies")}
        >
          <Text style={styles.addText}>Go to Movies 🎬</Text>
        </TouchableOpacity>

        {/* NOTES LIST */}
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>

              <Text style={styles.noteText}>{item.text}</Text>

              <View style={styles.actions}>

                <TouchableOpacity
                  onPress={() => toggleLike(item.id, item.liked)}
                >
                  <Ionicons
                    name={item.liked ? "heart" : "heart-outline"}
                    size={22}
                    color="red"
                  />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => deleteNote(item.id)}>
                  <Ionicons name="trash-outline" size={22} color="black" />
                </TouchableOpacity>

              </View>
            </View>
          )}
        />

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%"
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: 20
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15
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

  input: {
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    color: "black"
  },

  addBtn: {
    backgroundColor: "#5c81bdcc",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10
  },

  movieBtn: {
    backgroundColor: "#9b59b6",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10
  },

  addText: {
    color: "white",
    fontWeight: "bold"
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.4)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10
  },

  noteText: {
    fontSize: 16,
    marginBottom: 10,
    color: "black"
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between"
  }
});