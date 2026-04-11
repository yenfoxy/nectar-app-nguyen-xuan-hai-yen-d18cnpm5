// src/services/storageService.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = '@NectarUser';
const CART_KEY = '@NectarCart';
const ORDERS_KEY = '@NectarOrders';

// ====================== USER ======================
export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Save user error:', error);
  }
};

export const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Get user error:', error);
    return null;
  }
};

export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Remove user error:', error);
  }
};

// ====================== CART ======================
export const saveCart = async (cart) => {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Save cart error:', error);
  }
};

export const getCart = async () => {
  try {
    const cart = await AsyncStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Get cart error:', error);
    return [];
  }
};

export const clearCart = async () => {
  try {
    await AsyncStorage.removeItem(CART_KEY);
  } catch (error) {
    console.error('Clear cart error:', error);
  }
};

// ====================== ORDERS ======================
export const saveOrders = async (orders) => {
  try {
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error('Save orders error:', error);
  }
};

export const getOrders = async () => {
  try {
    const orders = await AsyncStorage.getItem(ORDERS_KEY);
    return orders ? JSON.parse(orders) : [];
  } catch (error) {
    console.error('Get orders error:', error);
    return [];
  }
};