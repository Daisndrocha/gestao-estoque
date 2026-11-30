import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { useInventory } from '../../context/InventoryContext';
import { THEME } from '../../global/theme';
import { styles } from './styles';

export function StockExit() {
  const { products, registerStockExit } = useInventory();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [exitQtyText, setExitQtyText] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, searchQuery]);

  const selectedProduct = products.find((p) => p.id === selectedId);

  function handleConfirmExit() {
    setFeedback(null);
    const qty = Number(exitQtyText);
    const result = registerStockExit(selectedId, qty);
    setFeedback({ ok: result.ok, text: result.message });

    if (result.ok) {
      setExitQtyText('');
    }
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Saída / Baixa de Produtos</Text>

        <CustomInput
          label="Buscar produto"
          iconName="search-outline"
          placeholder="Digite o nome para filtrar..."
          value={searchQuery}
          onChangeText={(text) => {
            setSearchQuery(text);
            setDropdownOpen(true);
          }}
        />

        <Text style={styles.selectLabel}>Produto selecionado</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.dropdownTrigger}
          onPress={() => setDropdownOpen((prev) => !prev)}
        >
          <Text style={styles.dropdownText}>
            {selectedProduct
              ? `${selectedProduct.name} (Saldo: ${selectedProduct.quantity})`
              : 'Selecione um produto na lista...'}
          </Text>
          <Ionicons
            name={dropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={THEME.colors.textMuted}
          />
        </TouchableOpacity>

        {dropdownOpen && (
          <View style={styles.dropdownList}>
            {filteredProducts.length === 0 ? (
              <View style={styles.dropdownItem}>
                <Text style={styles.dropdownItemStock}>Nenhum produto encontrado.</Text>
              </View>
            ) : (
              filteredProducts.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.dropdownItem,
                    item.id === selectedId ? styles.dropdownItemSelected : undefined,
                  ]}
                  onPress={() => {
                    setSelectedId(item.id);
                    setDropdownOpen(false);
                    setFeedback(null);
                  }}
                >
                  <Text style={styles.dropdownItemName}>{item.name}</Text>
                  <Text style={styles.dropdownItemStock}>{item.quantity} un.</Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        )}

        <CustomInput
          label="Quantidade de saída"
          iconName="remove-circle-outline"
          placeholder="Ex.: 2"
          keyboardType="number-pad"
          value={exitQtyText}
          onChangeText={setExitQtyText}
        />

        <CustomButton title="Confirmar Baixa" variant="secondary" onPress={handleConfirmExit} />

        {feedback ? (
          <Text style={feedback.ok ? styles.msgSuccess : styles.msgError}>{feedback.text}</Text>
        ) : null}
      </View>
    </ScrollView>
  );
}