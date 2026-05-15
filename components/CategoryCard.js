import { TouchableOpacity, Text, Image, StyleSheet } from "react-native";

export default function CategoryCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    marginRight: 15,
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  name: {
    color: "white",
    marginTop: 8,
    fontWeight: "600",
  },
});
