import React from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';   // ← Thêm dòng này

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {

  const categories = [
    { id: '1', name: 'Fruits', emoji: '🍎' },
    { id: '2', name: 'Beverages', emoji: '🥤' },
    { id: '3', name: 'Dairy', emoji: '🥛' },
    { id: '4', name: 'Snacks', emoji: '🍪' },
    { id: '5', name: 'Vegetables', emoji: '🥕' },
  ];

  const exclusiveOffers = [
    { 
      id: '1', 
      name: 'Organic Bananas', 
      unit: '1kg', 
      price: '2.99', 
      oldPrice: '4.99', 
      image: 'https://images.unsplash.com/photo-1668762924684-a9753a0a887c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Fresh organic bananas from Vietnam. Sweet and rich in potassium.'
    },
    { 
      id: '2', 
      name: 'Apple Juice', 
      unit: '1L', 
      price: '1.99', 
      oldPrice: '2.99', 
      image: 'https://images.unsplash.com/photo-1727989815707-1b9e8f376775?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: '100% natural apple juice, no added sugar.'
    },
    { 
      id: '3', 
      name: 'Fresh Milk', 
      unit: '1L', 
      price: '1.49', 
      oldPrice: '1.99', 
      image: 'https://plus.unsplash.com/premium_photo-1694481099872-29a6ece2672c?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'Fresh full cream milk from local farms.'
    },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryItem}>
      <Text style={styles.categoryEmoji}>{item.emoji}</Text>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderProduct = ({ item }) => (
    <TouchableOpacity 
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { item })}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
      <Text style={styles.productUnit}>{item.unit}</Text>
      
      <View style={styles.priceRow}>
        <View>
          <Text style={styles.currentPrice}>${item.price}</Text>
          {item.oldPrice && <Text style={styles.oldPrice}>${item.oldPrice}</Text>}
        </View>
        <View style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Nectar</Text>
        
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>Deliver to</Text>
          <Text style={styles.cityText}>Hanoi, Vietnam ▼</Text>
        </View>

        {/* Icon giỏ hàng + Icon Search (đi đến Explore) */}
        <View style={styles.headerRight}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('ExploreTab')}   // ← Sửa ở đây
            style={styles.iconButton}
          >
            <Ionicons name="search" size={24} color="#333" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="cart-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search store"
            placeholderTextColor="#999"
          />
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image 
            source={{ uri: 'https://picsum.photos/id/1015/800/300' }} 
            style={styles.bannerImage} 
            resizeMode="cover"
          />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Find by Categories</Text>
          <FlatList
            horizontal
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          />
        </View>

        {/* Exclusive Offer */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Exclusive Offer</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={exclusiveOffers}
            renderItem={renderProduct}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logo: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#53B175' 
  },
  locationContainer: { alignItems: 'center' },
  locationText: { fontSize: 12, color: '#888' },
  cityText: { fontSize: 14, fontWeight: '600' },

  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 16,
  },

  searchContainer: { paddingHorizontal: 16, marginVertical: 12 },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },

  bannerContainer: { marginHorizontal: 16, borderRadius: 16, overflow: 'hidden' },
  bannerImage: { width: '100%', height: 180 },

  section: { marginVertical: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  seeAll: { color: '#53B175', fontWeight: '600' },

  categoryList: { paddingHorizontal: 16 },
  categoryItem: {
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 12,
    width: 80,
  },
  categoryEmoji: { fontSize: 32, marginBottom: 8 },
  categoryName: { fontSize: 13, fontWeight: '500' },

  productCard: {
    width: 170,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  productImage: { width: '100%', height: 110, borderRadius: 12, marginBottom: 10 },
  productName: { fontWeight: '600', fontSize: 14, marginBottom: 4 },
  productUnit: { fontSize: 12, color: '#888', marginBottom: 8 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  currentPrice: { fontSize: 16, fontWeight: 'bold', color: '#53B175' },
  oldPrice: { fontSize: 13, textDecorationLine: 'line-through', color: '#999' },
  addButton: {
    backgroundColor: '#53B175',
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
});

export default HomeScreen;