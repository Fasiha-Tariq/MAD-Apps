import React, { useState } from "react";
import { View, Text, Button, Modal } from "react-native";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={{ marginTop: 50 }}>
      <Button 
        title="Open Modal" 
        onPress={() => setModalVisible(true)} 
      />

      <Modal 
        visible={modalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={{ 
          flex: 1
        }}>
          <View style={{ 
            backgroundColor: "white", 
            padding: 20, 
            borderRadius: 10 
          }}>
            <Text>
              This is a simple modal. Click the "Open Modal" button to display this popup screen.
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