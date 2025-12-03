import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: [],

  addProduct: (newProduct) =>
    set((state) => ({
      products: [...state.products, newProduct],
    })),

  updateStock: (id, qty) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, stock: p.stock + qty } : p
      ),
    })),

  sellProduct: (id, qty) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, stock: p.stock - qty } : p
      ),
    })),
}));
