import React from "react";
import { View, Text, TextInput, Button } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";


// ✅ Validation Schema
const validationSchema = Yup.object().shape({
  name: Yup.string().min(3, "Min 3 characters").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
});


// ✅ Reusable Form Component
const MyForm = ({ initialValues, onSubmit, render }) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {(formik) => render(formik)}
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
          alert(JSON.stringify(values));
        }}

        render={({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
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
              value={values.name}
              onChangeText={handleChange("name")}
              onBlur={handleBlur("name")}
            />

            {touched.name && errors.name && (
              <Text style={{ color: "red", fontSize: 12 }}>
                {errors.name}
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
              value={values.email}
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
            />

            {touched.email && errors.email && (
              <Text style={{ color: "red", fontSize: 12 }}>
                {errors.email}
              </Text>
            )}

            {/* SUBMIT */}
            <View style={{ marginTop: 20 }}>
              <Button title="Submit" onPress={handleSubmit} />
            </View>

          </View>
        )}
      />

    </View>
  );
}