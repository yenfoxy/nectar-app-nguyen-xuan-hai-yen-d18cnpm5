import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { getOrders } from '../services/storageService';

const OrdersScreen = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderDate}>{item.date}</Text>
        <Text style={styles.orderTotal}>${item.total}</Text>
      </View>

      <Text style={styles.orderTitle}>Đơn hàng #{item.id.slice(-6)}</Text>

      {item.items.map((product, index) => (
        <Text key={index} style={styles.productText}>
          • {product.name} × {product.quantity}
        </Text>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Chưa có đơn hàng nào</Text>
          <Text style={styles.emptySubText}>Hãy đặt hàng đầu tiên nhé!</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 20 },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    paddingHorizontal: 16, 
    marginBottom: 10 
  },
  list: { padding: 16 },
  orderCard: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  orderDate: { fontSize: 14, color: '#666' },
  orderTotal: { fontSize: 18, fontWeight: 'bold', color: '#53B175' },
  orderTitle: { fontWeight: '600', marginBottom: 8 },
  productText: { fontSize: 14, color: '#444', marginVertical: 2 },
  emptyContainer: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  emptyText: { fontSize: 18, color: '#888', marginBottom: 8 },
  emptySubText: { fontSize: 14, color: '#aaa' },
});

export default OrdersScreen;