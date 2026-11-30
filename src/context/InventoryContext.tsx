import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface AddProductInput {
  name: string;
  price: number;
  quantity: number;
}

interface ExitResult {
  ok: boolean;
  message: string;
}

interface InventoryContextData {
  products: Product[];
  isAuthenticated: boolean;
  userEmail: string;
  login: (email: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  addProduct: (input: AddProductInput) => void;
  registerStockExit: (productId: string, exitQuantity: number) => ExitResult;
}

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Teclado Mecânico ABNT2', price: 249.9, quantity: 14 },
  { id: '2', name: 'Mouse Sem Fio Ergonômico', price: 119.0, quantity: 4 },
  { id: '3', name: 'Cabo USB-C 2m', price: 39.5, quantity: 0 },
  { id: '4', name: 'Monitor 24" Full HD', price: 899.0, quantity: 3 },
];

export const LOW_STOCK_THRESHOLD = 5;

const InventoryContext = createContext<InventoryContextData>({} as InventoryContextData);

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string>('');

  async function login(email: string, password: string): Promise<{ ok: boolean; message?: string }> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const normalizedEmail = email.trim().toLowerCase();
        if (normalizedEmail === 'admin@estoque.com' && password === '123456') {
          setIsAuthenticated(true);
          setUserEmail(email.trim());
          resolve({ ok: true });
        } else {
          resolve({
            ok: false,
            message: 'Credenciais inválidas. Use admin@estoque.com e senha 123456.',
          });
        }
      }, 900);
    });
  }

  function logout() {
    setIsAuthenticated(false);
    setUserEmail('');
  }

  function addProduct(input: AddProductInput) {
    const newProduct: Product = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: input.name.trim(),
      price: input.price,
      quantity: input.quantity,
    };
    setProducts((prev) => [newProduct, ...prev]);
  }

  function registerStockExit(productId: string, exitQuantity: number): ExitResult {
    if (!productId) {
      return { ok: false, message: 'Selecione um produto na lista.' };
    }
    if (!Number.isFinite(exitQuantity) || exitQuantity <= 0 || !Number.isInteger(exitQuantity)) {
      return { ok: false, message: 'Informe uma quantidade inteira maior que zero.' };
    }

    const target = products.find((item) => item.id === productId);
    if (!target) {
      return { ok: false, message: 'Produto não encontrado no estoque.' };
    }
    if (exitQuantity > target.quantity) {
      return {
        ok: false,
        message: `Saldo insuficiente. Disponível: ${target.quantity} unidade(s).`,
      };
    }

    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity - exitQuantity } : item
      )
    );

    return {
      ok: true,
      message: `Saída de ${exitQuantity} unidade(s) de "${target.name}" registrada.`,
    };
  }

  return (
    <InventoryContext.Provider
      value={{
        products,
        isAuthenticated,
        userEmail,
        login,
        logout,
        addProduct,
        registerStockExit,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory(): InventoryContextData {
  return useContext(InventoryContext);
}