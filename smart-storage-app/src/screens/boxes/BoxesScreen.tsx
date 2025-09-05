import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const BoxesScreen = () => {
  const mockBoxes = [
    {
      id: '1',
      barcode: 'SS001234',
      status: 'stored',
      createdAt: '2024-01-15',
      items: ['Winter clothes', 'Books'],
    },
    {
      id: '2', 
      barcode: 'SS001235',
      status: 'in_transit',
      createdAt: '2024-01-14',
      items: ['Electronics', 'Documents'],
    },
    {
      id: '3',
      barcode: 'SS001236', 
      status: 'delivered',
      createdAt: '2024-01-10',
      items: ['Furniture'],
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'stored': return '#28a745';
      case 'in_transit': return '#ffc107';
      case 'delivered': return '#6c757d';
      default: return '#007AFF';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'stored': return 'Stored';
      case 'in_transit': return 'In Transit';
      case 'delivered': return 'Delivered';
      default: return 'Unknown';
    }
  };

  const renderBox = ({item}: {item: any}) => (
    <TouchableOpacity style={styles.boxCard}>
      <View style={styles.boxHeader}>
        <Text style={styles.boxBarcode}>#{item.barcode}</Text>
        <View style={[styles.statusBadge, {backgroundColor: getStatusColor(item.status)}]}>
          <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
        </View>
      </View>
      
      <Text style={styles.boxDate}>Created: {item.createdAt}</Text>
      
      <View style={styles.itemsContainer}>
        <Text style={styles.itemsLabel}>Items:</Text>
        {item.items.map((itemName: string, index: number) => (
          <Text key={index} style={styles.itemText}>• {itemName}</Text>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Boxes</Text>
        <TouchableOpacity style={styles.newBoxButton}>
          <Text style={styles.newBoxText}>+ New Box</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockBoxes}
        renderItem={renderBox}
        keyExtractor={item => item.id}
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  newBoxButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  newBoxText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 24,
  },
  boxCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  boxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  boxBarcode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  boxDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  itemsContainer: {
    marginTop: 8,
  },
  itemsLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  itemText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
});

export default BoxesScreen;