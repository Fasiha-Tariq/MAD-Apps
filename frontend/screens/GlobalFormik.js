import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";


// ✅ Validation Schema
const validationSchema = Yup.object().shape({
  name: Yup.string().min(3, "Too short").required("Name required"),
  email: Yup.string().email("Invalid email").required("Email required"),
});


// ✅ Reusable FORM COMPONENT
const MyForm = ({ initialValues, onSubmit, render }) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(formikProps) => render(formikProps)}  
      {/* 👈 we pass ALL Formik props to parent via render prop */}
    </Formik>
  );
};

export default function App() {
  return (
    <View style={styles.container}>

      <MyForm
        initialValues={{ name: "", email: "" }}

        onSubmit={(values) => {
          console.log(values);
          alert(JSON.stringify(values));
        }}

        render={(prop) => (
          <View>

            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter name"
              value={prop.values.name}
              onChangeText={prop.handleChange("name")} 
              onBlur={prop.handleBlur("name")}         
            />

            {prop.touched.name && prop.errors.name && (
              <Text style={styles.error}>{prop.errors.name}</Text>
            )}

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter email"
              value={prop.values.email}
              onChangeText={prop.handleChange("email")}
              onBlur={prop.handleBlur("email")}
            />

            {prop.touched.email && prop.errors.email && (
              <Text style={styles.error}>{prop.errors.email}</Text>
            )}

            <Button 
         
            title="Submit" onPress={prop.handleSubmit} />
            
          </View>
        )}
      />

    </View>
  );
}


// Styles
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20 },
  label: { 
    marginTop: 10, 
    fontWeight: "bold" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 5,
    borderRadius: 5,
  },
  error: { color: "red", fontSize: 12 },
});