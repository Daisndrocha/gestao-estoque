import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RegisterProduct } from '../pages/RegisterProduct';
import { StockList } from '../pages/StockList';
import { StockExit } from '../pages/StockExit';
import { useInventory } from '../context/InventoryContext';
import { RootStackParamList } from './auth.routes';
import { THEME } from '../global/theme';

export type AppTabParamList = {
  Cadastro: undefined;
  Estoque: undefined;
  Saida: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

export function BottomRoutes() {
  const { logout } = useInventory();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  function handleLogout() {
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerTitle: '',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: THEME.colors.background },
        headerRight: () => (
          <TouchableOpacity onPress={handleLogout} style={{ marginRight: 16 }}>
            <Ionicons name="log-out-outline" size={22} color={THEME.colors.textMuted} />
          </TouchableOpacity>
        ),
        tabBarActiveTintColor: THEME.colors.primary,
        tabBarInactiveTintColor: THEME.colors.textMuted,
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'cube';

          if (route.name === 'Cadastro') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Estoque') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Saida') {
            iconName = focused ? 'exit' : 'exit-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Cadastro" component={RegisterProduct} options={{ title: 'Cadastro' }} />
      <Tab.Screen name="Estoque" component={StockList} options={{ title: 'Estoque' }} />
      <Tab.Screen name="Saida" component={StockExit} options={{ title: 'Saída' }} />
    </Tab.Navigator>
  );
}