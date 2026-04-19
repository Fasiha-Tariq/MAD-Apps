import React, { useState } from "react";
import { View, Text, Button, Modal } from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      
      <Button 
        title="Open Modal" 
        onPress={() => setModalVisible(true)} 
      />

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
      >
        <View style={{ 
          flex: 1, 
          justifyContent: "center", 
          alignItems: "center", 
          backgroundColor: "rgba(0,0,0,0.5)" 
        }}>
          
          <View style={{ 
            width: 300,
            backgroundColor: "white",
            padding: 20,
            borderRadius: 10,
            alignItems: "center"
          }}>
            
            <Text style={{ 
              fontSize: 16, 
              marginBottom: 15, 
              textAlign: "center" 
            }}>
              This is a modal with inline styling. Click the "Open Modal" button to display this popup screen.
            </Text>

            <Button 
              title="Close Modal" 
              onPress={() => setModalVisible(false)} 
            />

          </View>
        </View>
      </Modal>

    </View>
  );
}