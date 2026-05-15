import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  Alert,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";

import { Formik } from "formik";
import * as Yup from "yup";

import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

import { AuthContext } from "../context/AuthContext";
import { sendPasswordResetEmail } from "firebase/auth";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { auth, db } from "../firebase/config";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,  
} from "firebase/firestore";
export default function AuthScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [signup, setSignup] = useState(false);

  // ================= MODAL STATES =================
  const [modalVisible, setModalVisible] = useState(false);
  const [fpEmail, setFpEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const validationSchema = Yup.object({
    username: signup
      ? Yup.string().min(3, "Minimum 3 characters").required()
      : Yup.string(),
    email: Yup.string().email("Invalid email").required(),
    password: Yup.string().min(6).required(),
  });

  // ================= LOGIN / SIGNUP =================
  const handleSubmitForm = async (values) => {
    try {
      const isAdmin =
        values.email === "admin@gmail.com" && values.password === "admin123";

      let user;

      if (signup) {
        const res = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );

        user = res.user;

        // SAVE USER + PASSWORD IN FIRESTORE
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          username: values.username,
          email: values.email,
          password: values.password, // 🔥 IMPORTANT
          admin: isAdmin,
          createdAt: new Date(),
        });
      } else {
        const res = await signInWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );

        user = res.user;
      }

      const userDoc = await getDoc(doc(db, "users", user.uid));
      const userData = userDoc.data();

      await login({
        uid: user.uid,
        email: values.email,
        username: userData?.username || "",
        admin: userData?.admin || false,
      });

      Alert.alert("Success", signup ? "Account created!" : "Login success!");

      if (isAdmin) navigation.replace("AdminPanel");
      else navigation.replace("Main");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };
// handle forgot password
const handleForgotPassword = async (email) => {
  try {
    if (!email) {
      return Alert.alert("Error", "Please enter your email");
    }

    await sendPasswordResetEmail(auth, email);

    Alert.alert(
      "Check your email 📩",
      "We sent a password reset link to your email"
    );

  } catch (error) {
    Alert.alert("Error", error.message);
  }
};

  return (
    <ImageBackground source={require("../assets/bg.jpg")} style={styles.bg}>
      <View style={styles.overlay} />

      {/* HEADER */}
      <View style={styles.header}>
        <Image source={require("../assets/logo.jpg")} style={styles.logo} />
        <Text style={styles.brand}>SMART SHOP</Text>
      </View>

      {/* LOGIN CARD */}
      <View style={styles.card}>
        <Text style={styles.title}>
          {signup ? "Create Account" : "Welcome Back"}
        </Text>

        <Formik
          initialValues={{ username: "", email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmitForm}
        >
          {({ handleChange, handleSubmit, values }) => (
            <>
              {signup && (
                <CustomInput
                  icon="person"
                  placeholder="Username"
                  value={values.username}
                  onChangeText={handleChange("username")}
                />
              )}

              <CustomInput
                icon="mail"
                placeholder="Email"
                value={values.email}
                onChangeText={handleChange("email")}
              />

              <CustomInput
                icon="lock-closed"
                placeholder="Password"
                secureTextEntry
                value={values.password}
                onChangeText={handleChange("password")}
              />

              <CustomButton
                title={signup ? "Sign Up" : "Login"}
                onPress={handleSubmit}
              />

              {/* FORGOT PASSWORD */}
              {!signup && (
                <TouchableOpacity
                  onPress={() => setModalVisible(true)}
                  style={{ marginTop: 10 }}
                >
                  <Text style={{ color: "#4F46E5", textAlign: "center" }}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity onPress={() => setSignup(!signup)}>
                <Text style={styles.switchText}>
                  {signup
                    ? "Already have account? Login"
                    : "Create new account"}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </Formik>
      </View>

      {/* ================= MODAL ================= */}
      <Modal visible={modalVisible} transparent animationType="fade">
  <View style={styles.modalBg}>
    <View style={styles.modalCard}>
      
      <Text style={styles.modalTitle}>Forgot Password</Text>

      <TextInput
        placeholder="Enter your email"
        style={styles.input}
        value={fpEmail}
        onChangeText={setFpEmail}
      />

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={() => handleForgotPassword(fpEmail)}
      >
        <Text style={{ color: "#fff", fontWeight: "700" }}>
          Send Reset Link
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setModalVisible(false)}>
        <Text style={{ textAlign: "center", marginTop: 10 }}>
          Cancel
        </Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>
{/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🔒 Secure • ⚡ Fast Checkout • 🛍 Trusted Shopping
        </Text>
      </View>
    </ImageBackground>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: "center" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(79,70,229,0.35)",
  },

  header: { alignItems: "center", marginBottom: 20 },

  logo: { width: 80, height: 80, borderRadius: 15 },

  brand: { color: "#fff", fontSize: 26, fontWeight: "900" },

  card: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 20,
  },

  title: { fontSize: 22, fontWeight: "800", textAlign: "center" },

  switchText: {
    textAlign: "center",
    marginTop: 10,
    color: "#4F46E5",
    fontWeight: "700",
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },

  modalCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#F3F4F6",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  saveBtn: {
    backgroundColor: "#4F46E5",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  footer: {
    alignItems: "center",
  },

  footerText: {
    color: "#E5E7EB",
    fontSize: 12,
  },
});