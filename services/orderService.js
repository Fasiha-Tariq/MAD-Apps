import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "../firebase/config";

const ORDERS_COLLECTION = "orders";


// ➤ PLACE ORDER (CREATE ORDER + INVOICE)
export const placeOrderService = async (orderData) => {
  try {
    const order = {
      ...orderData,
      createdAt: new Date(),
    };

    const docRef = await addDoc(
      collection(db, ORDERS_COLLECTION),
      order
    );

    return docRef.id;
  } catch (error) {
    console.log("Place order error:", error);
    throw error;
  }
};


// ➤ GET ALL ORDERS (ORDER HISTORY)
export const getOrdersService = async () => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    let orders = [];

    snapshot.forEach((docItem) => {
      orders.push({
        id: docItem.id,
        ...docItem.data(),
      });
    });

    return orders;
  } catch (error) {
    console.log("Get orders error:", error);
    return [];
  }
};


// ➤ GET USER ORDERS (OPTIONAL FEATURE)
export const getUserOrdersService = async (userId) => {
  try {
    const q = query(
      collection(db, ORDERS_COLLECTION)
      // You can add where("userId", "==", userId) if needed
    );

    const snapshot = await getDocs(q);

    let orders = [];

    snapshot.forEach((docItem) => {
      const data = docItem.data();

      if (data.userId === userId) {
        orders.push({
          id: docItem.id,
          ...data,
        });
      }
    });

    return orders;
  } catch (error) {
    console.log("User orders error:", error);
    return [];
  }
};