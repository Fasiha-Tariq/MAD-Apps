import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductCard({
  item,
  onAdd,
  onEdit,
  onDelete,
  admin,
}) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.price}>${item.price}</Text>

      <Text style={styles.stock}>{item.stock}</Text>

      <TouchableOpacity style={styles.btn} onPress={onAdd}>
        <Text style={styles.btnText}>Add To Cart</Text>
      </TouchableOpacity>

      {admin && (
        <>
          <TouchableOpacity style={styles.edit} onPress={onEdit}>
            <Text>Edit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.delete} onPress={onDelete}>
            <Text style={{ color: '#fff' }}>Delete</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    marginVertical: 10,
    elevation: 5,
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    color: 'green',
  },

  stock: {
    color: 'gray',
    marginVertical: 5,
  },

  btn: {
    backgroundColor: '#4F46E5',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  edit: {
    backgroundColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },

  delete: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
});