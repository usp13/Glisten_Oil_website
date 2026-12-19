"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export interface CartItem {
  slug: string;
  name: string;
  quantity: number;
  unit: string;
  packaging: string;
}

interface QuoteContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (slug: string) => void;
  updateItem: (slug: string, patch: Partial<CartItem>) => void;
  clearItems: () => void;
  totalCount: number;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);
const STORAGE_KEY = "glisten-rfq-cart-v1";

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.find((p) => p.slug === item.slug);
      if (exists) {
        return prev.map((p) =>
          p.slug === item.slug ? { ...p, quantity: item.quantity, unit: item.unit, packaging: item.packaging } : p
        );
      }
      return [...prev, item];
    });
  };

  const removeItem = (slug: string) => {
    setItems((prev) => prev.filter((p) => p.slug !== slug));
  };

  const updateItem = (slug: string, patch: Partial<CartItem>) => {
    setItems((prev) => prev.map((p) => (p.slug === slug ? { ...p, ...patch } : p)));
  };

  const clearItems = () => setItems([]);

  return (
    <QuoteContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateItem,
        clearItems,
        totalCount: items.length,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}
