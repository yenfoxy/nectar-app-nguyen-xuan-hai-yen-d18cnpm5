import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';

const ExploreScreen = ({ navigation }) => {
  const categories = [
    {
      id: '1',
      name: 'Fruits & Vegetables',
      emoji: '🥕',
      color: '#FF9800',
      image: 'https://picsum.photos/id/1015/300/200',
    },
    {
      id: '2',
      name: 'Beverages',
      emoji: '🥤',
      color: '#2196F3',
      image: 'https://picsum.photos/id/106/300/200',
    },
    {
      id: '3',
      name: 'Dairy & Eggs',
      emoji: '🥛',
      color: '#E91E63',
      image: 'https://picsum.photos/id/201/300/200',
    },
    {
      id: '4',
      name: 'Snacks',
      emoji: '🍪',
      color: '#FFC107',
      image: 'https://picsum.photos/id/251/300/200',
    },
    {
      id: '5',
      name: 'Bakery',
      emoji: '🥐',
      color: '#9C27B0',
      image: 'https://picsum.photos/id/292/300/200',
    },
    {
      id: '6',
      name: 'Household',
      emoji: '🧼',
      color: '#607D8B',
      image: 'https://picsum.photos/id/367/300/200',
    },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => {
        if (item.name === 'Beverages') {
          navigation.navigate('Beverages');
        } else {
          // Tạm thời alert, sau này bạn có thể tạo thêm màn hình cho từng category
          alert(`Bạn đã chọn danh mục: ${item.name}`);
        }
      }}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <View style={[styles.overlay, { backgroundColor: item.color + '99' }]} />
      <View style={styles.categoryContent}>
        <Text style={styles.categoryEmoji}>{item.emoji}</Text>
        <Text style={styles.categoryName}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search categories or products"
          placeholderTextColor="#999"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },

  searchContainer: { padding: 16 },
  searchInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },

  section: { paddingHorizontal: 16, paddingBottom: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  categoryCard: {
    width: '48%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6,
  },
  categoryContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
  },
  categoryEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default ExploreScreen;