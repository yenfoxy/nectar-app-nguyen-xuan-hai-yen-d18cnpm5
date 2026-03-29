import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const ProductDetail = ({ route, navigation }) => {
  // Nhận dữ liệu sản phẩm từ Home Screen (sau này sẽ truyền qua route.params)
  const { item } = route.params || {
    name: 'Organic Bananas',
    unit: '1kg',
    price: '2.99',
    oldPrice: '4.99',
    image: 'https://picsum.photos/id/1015/800/600',
    description: 'Fresh organic bananas from Vietnam. Rich in potassium and perfect for daily consumption.',
  };

  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const totalPrice = (parseFloat(item.price) * quantity).toFixed(2);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
          <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '♡'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <Image source={{ uri: item.image }} style={styles.productImage} />

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productUnit}>{item.unit}</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>★★★★☆</Text>
            <Text style={styles.reviewCount}> (124 reviews)</Text>
          </View>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>${item.price}</Text>
            {item.oldPrice && (
              <Text style={styles.oldPrice}>${item.oldPrice}</Text>
            )}
          </View>

          {/* Description */}
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{item.description}</Text>

          {/* Quantity Selector */}
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityContainer}>
            <TouchableOpacity 
              style={styles.quantityButton} 
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Text style={styles.quantityText}>-</Text>
            </TouchableOpacity>
            
            <Text style={styles.quantityValue}>{quantity}</Text>
            
            <TouchableOpacity 
              style={styles.quantityButton} 
              onPress={() => setQuantity(quantity + 1)}
            >
              <Text style={styles.quantityText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Fixed Add to Cart Button */}
      <View style={styles.bottomContainer}>
        <View style={styles.totalPriceContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>${totalPrice}</Text>
        </View>

        <TouchableOpacity style={styles.addToCartButton}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  backButton: { fontSize: 28, color: '#333' },
  favoriteIcon: { fontSize: 28 },

  productImage: {
    width: '100%',
    height: 320,
    resizeMode: 'cover',
  },

  infoContainer: { padding: 16, paddingTop: 20 },
  productName: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  productUnit: { fontSize: 16, color: '#666', marginBottom: 12 },

  ratingContainer: { flexDirection: 'row', marginBottom: 16 },
  rating: { fontSize: 18, color: '#FFB800' },
  reviewCount: { fontSize: 16, color: '#888' },

  priceContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  currentPrice: { fontSize: 28, fontWeight: 'bold', color: '#53B175' },
  oldPrice: { 
    fontSize: 18, 
    color: '#999', 
    textDecorationLine: 'line-through', 
    marginLeft: 12 
  },

  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 8 },
  description: { fontSize: 15, lineHeight: 22, color: '#444' },

  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 8,
    alignSelf: 'flex-start',
  },
  quantityButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  quantityText: { fontSize: 24, fontWeight: 'bold' },
  quantityValue: { fontSize: 20, fontWeight: '600', marginHorizontal: 24 },

  bottomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  totalPriceContainer: { flex: 1 },
  totalLabel: { fontSize: 14, color: '#888' },
  totalPrice: { fontSize: 22, fontWeight: 'bold', color: '#53B175' },

  addToCartButton: {
    backgroundColor: '#53B175',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProductDetail;