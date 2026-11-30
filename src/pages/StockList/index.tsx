import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ProductCard } from '../../components/ProductCard';
import { LOW_STOCK_THRESHOLD, useInventory } from '../../context/InventoryContext';
import { styles } from './styles';

export function StockList() {
  const { products } = useInventory();

  const totalUnits = products.reduce((acc, item) => acc + item.quantity, 0);
  const lowOrEmptyCount = products.filter((item) => item.quantity <= LOW_STOCK_THRESHOLD).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controle de Estoque</Text>

      <View style={styles.summaryRow}>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryLabel}>Itens</Text>
          <Text style={styles.summaryValue}>{products.length}</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryLabel}>Total Un.</Text>
          <Text style={styles.summaryValue}>{totalUnits}</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryLabel}>Alerta / Zerado</Text>
          <Text style={[styles.summaryValue, styles.alertValue]}>{lowOrEmptyCount}</Text>
        </View>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum produto cadastrado.</Text>}
      />
    </View>
  );
}