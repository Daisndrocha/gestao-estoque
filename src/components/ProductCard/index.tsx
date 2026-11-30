import React from 'react';
import { View, Text } from 'react-native';
import { LOW_STOCK_THRESHOLD, Product } from '../../context/InventoryContext';
import { styles } from './styles';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.quantity === 0;
  const isLowStock = product.quantity > 0 && product.quantity <= LOW_STOCK_THRESHOLD;

  const badgeStyle = isOutOfStock
    ? styles.badgeEmpty
    : isLowStock
      ? styles.badgeLow
      : styles.badgeAvailable;

  const badgeTextStyle = isOutOfStock
    ? styles.textEmpty
    : isLowStock
      ? styles.textLow
      : styles.textAvailable;

  const statusLabel = isOutOfStock
    ? 'Sem Estoque'
    : isLowStock
      ? 'Estoque Baixo'
      : 'Disponível';

  const formattedPrice = product.price.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{product.name}</Text>
        <View style={[styles.badge, badgeStyle]}>
          <Text style={[styles.badgeText, badgeTextStyle]}>{statusLabel}</Text>
        </View>
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.price}>{formattedPrice}</Text>
        <Text style={styles.quantity}>Saldo: {product.quantity} un.</Text>
      </View>
    </View>
  );
}