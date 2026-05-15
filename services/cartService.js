import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where,
  getDocs,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/config";

const CART_COLLECTION = "cart";

// 🛒 ADD TO CART
export const addToCartService = async (item) => {
  try {
    // CHECK IF PRODUCT ALREADY EXISTS
    const q = query(
      collection(db, CART_COLLECTION),
      where("userId", "==", item.userId),
      where("productId", "==", item.productId),
    );

    const snapshot = await getDocs(q);

    // IF EXISTS → UPDATE QUANTITY
    if (!snapshot.empty) {
      const existingDoc = snapshot.docs[0];

      const existingData = existingDoc.data();

      await updateDoc(doc(db, CART_COLLECTION, existingDoc.id), {
        quantity: (existingData.quantity || 1) + 1,
      });

      return;
    }

    // ADD NEW PRODUCT
    await addDoc(collection(db, CART_COLLECTION), {
      ...item,
      quantity: 1,
      createdAt: new Date(),
    });
  } catch (error) {
    console.log("Add To Cart Error:", error);

    throw error;
  }
};

// 🔥 REALTIME CART LISTENER
export const subscribeCartItems = (userId, callback) => {
  const q = query(
    collection(db, CART_COLLECTION),
    where("userId", "==", userId),
  );

  // REALTIME LISTENER
  return onSnapshot(q, (snapshot) => {
    const cartItems = [];

    snapshot.forEach((docItem) => {
      cartItems.push({
        cartId: docItem.id,
        ...docItem.data(),
      });
    });

    callback(cartItems);
  });
};

// ✏️ UPDATE CART QUANTITY
export const updateCartItemService = async (cartId, quantity) => {
  try {
    await updateDoc(doc(db, CART_COLLECTION, cartId), {
      quantity,
    });
  } catch (error) {
    console.log("Update Cart Error:", error);

    throw error;
  }
};

// ❌ REMOVE CART ITEM
export const removeCartItemService = async (cartId) => {
  try {
    await deleteDoc(doc(db, CART_COLLECTION, cartId));
  } catch (error) {
    console.log("Delete Cart Error:", error);

    throw error;
  }
};
