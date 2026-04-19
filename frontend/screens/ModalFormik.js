import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Formik } from "formik";
import * as Yup from "yup";


// ✅ Validation Schema
const validationSchema = Yup.object().shape({
  name: Yup.string().min(3, "Min 3 characters").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});


// ✅ MAIN APP
export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>

      {/* OPEN BUTTON */}
      <Button title="Open Form" onPress={() => setModalVisible(true)} />

      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>

          <Text style={styles.title}>User Registration</Text>

          <Formik
            initialValues={{ name: "", email: "" }}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              console.log(values);
              alert("Submitted: " + JSON.stringify(values));
              resetForm();
              setModalVisible(false);
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              resetForm,
            }) => (
              <View>

                {/* NAME */}
                <Text style={styles.label}>Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter name"
                  value={values.name}
                  onChangeText={handleChange("name")}
                  onBlur={handleBlur("name")}
                />
                {touched.name && errors.name && (
                  <Text style={styles.error}>{errors.name}</Text>
                )}

                {/* EMAIL */}
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter email"
                  keyboardType="email-address"
                  value={values.email}
                  onChangeText={handleChange("email")}
                  onBlur={handleBlur("email")}
                />
                {touched.email && errors.email && (
                  <Text style={styles.error}>{errors.email}</Text>
                )}

                {/* BUTTONS */}
                <View style={styles.buttonRow}>
                  <Button title="Submit" onPress={handleSubmit} />
                </View>

                <View style={{ marginTop: 10 }}>
                  <Button
                    title="Close"
                    color="red"
                    onPress={() => {
                      resetForm();
                      setModalVisible(false);
                    }}
                  />
                </View>

              </View>
            )}
          </Formik>

        </View>
      </Modal>

    </View>
  );
}


// ✅ GLOBAL STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  modalContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  label: {
    marginTop: 10,
    fontWeight: "bold",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5,
    borderRadius: 8,
    backgroundColor: "white",
  },

  error: {
    color: "red",
    fontSize: 12,
  },

  buttonRow: {
    marginTop: 20,
  },
});