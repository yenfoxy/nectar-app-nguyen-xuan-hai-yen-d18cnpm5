import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { getCart, saveCart, clearCart, getOrders, saveOrders } from '../services/storageService';

const CartScreen = () => {
  const [cart, setCart] = useState([]);

  const loadCart = useCallback(async () => {
    const data = await getCart();
    setCart(data);
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Tăng/Giảm số lượng
  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  // Xóa sản phẩm
  const removeItem = async (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    await saveCart(updatedCart);
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0).toFixed(2);
  };

  // Checkout + Lưu đơn hàng
  const checkout = async () => {
    if (cart.length === 0) return;

    const newOrder = {
      id: Date.now().toString(),
      items: [...cart],
      total: getTotal(),
      date: new Date().toLocaleString('vi-VN'),
    };

    const existingOrders = await getOrders();
    await saveOrders([...existingOrders, newOrder]);

    Alert.alert('✅ Đặt hàng thành công!', 'Cảm ơn bạn đã mua hàng tại Nectar.', [
      {
        text: 'OK',
        onPress: async () => {
          await clearCart();
          setCart([]);
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemUnit}>{item.unit}</Text>
        <Text style={styles.itemPrice}>${item.price}</Text>
      </View>

      <View style={styles.quantityControl}>
        <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity - 1)}>
          <Text style={styles.qtyBtn}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)}>
          <Text style={styles.qtyBtn}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeBtn}>
        <Text style={{ color: 'red', fontSize: 18 }}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cart ({cart.length})</Text>

      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Giỏ hàng của bạn đang trống</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
          />

          <View style={styles.bottomBar}>
            <View>
              <Text style={styles.totalLabel}>Tổng tiền</Text>
              <Text style={styles.totalPrice}>${getTotal()}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} onPress={checkout}>
              <Text style={styles.checkoutText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', padding: 16 },
  emptyText: { textAlign: 'center', marginTop: 100, fontSize: 18, color: '#888' },
  list: { padding: 16 },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  itemImage: { width: 70, height: 70, borderRadius: 10 },
  itemInfo: { flex: 1, marginLeft: 12 },
  itemName: { fontWeight: '600', fontSize: 16 },
  itemUnit: { color: '#666' },
  itemPrice: { color: '#53B175', fontWeight: 'bold', marginTop: 4 },
  quantityControl: { flexDirection: 'row', alignItems: 'center', marginRight: 10 },
  qtyBtn: { fontSize: 22, paddingHorizontal: 12, color: '#53B175' },
  quantity: { fontSize: 16, fontWeight: '600', paddingHorizontal: 8 },
  removeBtn: { padding: 8 },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalLabel: { fontSize: 14, color: '#666' },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: '#53B175' },
  checkoutBtn: {
    backgroundColor: '#53B175',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  checkoutText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

export default CartScreen;