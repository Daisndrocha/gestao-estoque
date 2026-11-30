import React, { useState } from 'react';
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { useInventory } from '../../context/InventoryContext';
import { RootStackParamList } from '../../routes/auth.routes';
import { styles } from './styles';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export function Login() {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login } = useInventory();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setEmailError('');
    setPasswordError('');
    setAuthError('');

    let valid = true;
    if (!email.trim()) {
      setEmailError('Informe o e-mail.');
      valid = false;
    }
    if (!password.trim()) {
      setPasswordError('Informe a senha.');
      valid = false;
    }
    if (!valid) return;

    setLoading(true);
    const result = await login(email, password);
    setLoading(false);

    if (!result.ok) {
      setAuthError(result.message ?? 'Falha na autenticação.');
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'BottomRoutes' }],
    });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Mini ERP Estoque</Text>
        <Text style={styles.subtitle}>Acesse sua conta para gerenciar o inventário</Text>

        {authError ? <Text style={styles.authError}>{authError}</Text> : null}

        <CustomInput
          label="E-mail"
          iconName="mail-outline"
          placeholder="admin@estoque.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          error={emailError}
        />

        <CustomInput
          label="Senha"
          iconName="lock-closed-outline"
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          error={passwordError}
        />

        <CustomButton title="Entrar" loading={loading} onPress={handleLogin} />

        <Text style={styles.hint}>Demo: admin@estoque.com / 123456</Text>
      </View>
    </KeyboardAvoidingView>
  );
}