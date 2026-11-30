import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { useInventory } from '../../context/InventoryContext';
import { styles } from './styles';

export function RegisterProduct() {
  const { addProduct } = useInventory();

  const [name, setName] = useState('');
  const [priceText, setPriceText] = useState('');
  const [quantityText, setQuantityText] = useState('');

  const [nameError, setNameError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [quantityError, setQuantityError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  function handleSave() {
    setNameError('');
    setPriceError('');
    setQuantityError('');
    setSuccessMsg('');

    const normalizedPrice = Number(priceText.replace(',', '.'));
    const normalizedQty = Number(quantityText);

    let valid = true;
    if (!name.trim()) {
      setNameError('Nome do produto é obrigatório.');
      valid = false;
    }
    if (!priceText.trim() || !Number.isFinite(normalizedPrice) || normalizedPrice <= 0) {
      setPriceError('Informe um preço válido maior que zero.');
      valid = false;
    }
    if (
      !quantityText.trim() ||
      !Number.isFinite(normalizedQty) ||
      !Number.isInteger(normalizedQty) ||
      normalizedQty < 0
    ) {
      setQuantityError('Informe uma quantidade inicial inteira (0 ou maior).');
      valid = false;
    }

    if (!valid) return;

    addProduct({
      name,
      price: normalizedPrice,
      quantity: normalizedQty,
    });

    setSuccessMsg(`Produto "${name.trim()}" adicionado ao estoque.`);
    setName('');
    setPriceText('');
    setQuantityText('');
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.card}>
        <Text style={styles.title}>Cadastro de Produtos</Text>

        <CustomInput
          label="Nome do produto"
          iconName="cube-outline"
          placeholder="Ex.: SSD NVMe 1TB"
          value={name}
          onChangeText={setName}
          error={nameError}
        />

        <CustomInput
          label="Preço unitário (R$)"
          iconName="cash-outline"
          placeholder="Ex.: 389.90"
          keyboardType="decimal-pad"
          value={priceText}
          onChangeText={setPriceText}
          error={priceError}
        />

        <CustomInput
          label="Quantidade inicial"
          iconName="layers-outline"
          placeholder="Ex.: 10"
          keyboardType="number-pad"
          value={quantityText}
          onChangeText={setQuantityText}
          error={quantityError}
        />

        <CustomButton title="Cadastrar Produto" onPress={handleSave} />

        {successMsg ? <Text style={styles.feedbackSuccess}>{successMsg}</Text> : null}
      </View>
    </ScrollView>
  );
}