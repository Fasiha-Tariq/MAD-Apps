import React from "react";
import { View, Text, TextInput, Button } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";


// ✅ Validation Schema
const validationSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});


// ✅ Reusable Form Component
const MyForm = ({ initialValues, onSubmit, render }) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(prop) => render(prop)}
    </Formik>
  );
};


// ✅ MAIN APP
export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#f5f5f5",
      }}
    >

      <MyForm
        initialValues={{ name: "", email: "" }}

        onSubmit={(values) => {
          console.log(values);
          alert("Submitted: " + JSON.stringify(values));
        }}

        render={(prop) => (
          <View>

            {/* TITLE */}
            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 20,
              }}
            >
              User Form
            </Text>

            {/* NAME */}
            <Text style={{ fontWeight: "bold", marginTop: 10 }}>Name</Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                marginTop: 5,
                borderRadius: 5,
                backgroundColor: "white",
              }}
              placeholder="Enter name"
              value={prop.values.name}
              onChangeText={prop.handleChange("name")}
              onBlur={prop.handleBlur("name")}
            />

            {prop.touched.name && prop.errors.name && (
              <Text style={{ color: "red", fontSize: 12 }}>
                {prop.errors.name}
              </Text>
            )}

            {/* EMAIL */}
            <Text style={{ fontWeight: "bold", marginTop: 10 }}>Email</Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: "#ccc",
                padding: 10,
                marginTop: 5,
                borderRadius: 5,
                backgroundColor: "white",
              }}
              placeholder="Enter email"
              keyboardType="email-address"
              value={prop.values.email}
              onChangeText={prop.handleChange("email")}
              onBlur={prop.handleBlur("email")}
            />

            {prop.touched.email && prop.errors.email && (
              <Text style={{ color: "red", fontSize: 12 }}>
                {prop.errors.email}
              </Text>
            )}

            {/* BUTTON */}
            <View style={{ marginTop: 20 }}>
              <Button title="Submit" onPress={prop.handleSubmit} />
            </View>

          </View>
        )}
      />

    </View>
  );
}