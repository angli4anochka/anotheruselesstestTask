import { create } from 'zustand';
import type { Product } from '../types/product';

interface ProductStore {
  products: Product[];
  filter: 'all' | 'favorites';
  searchQuery: string;
  currentPage: number;
  productsPerPage: number;
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  toggleLike: (id: number) => void;
  setFilter: (filter: 'all' | 'favorites') => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  getFilteredProducts: () => Product[];
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  filter: 'all',
  searchQuery: '',
  currentPage: 1,
  productsPerPage: 12,

  setProducts: (products) => set({ products }),

  addProduct: (product) =>
    set((state) => ({
      products: [product, ...state.products],
    })),

  updateProduct: (id, updatedProduct) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updatedProduct } : p
      ),
    })),

  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  toggleLike: (id) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, isLiked: !p.isLiked } : p
      ),
    })),

  setFilter: (filter) => set({ filter, currentPage: 1 }),

  setSearchQuery: (searchQuery) => set({ searchQuery, currentPage: 1 }),

  setCurrentPage: (currentPage) => set({ currentPage }),

  getFilteredProducts: () => {
    const { products, filter, searchQuery } = get();

    let filtered = products;

    if (filter === 'favorites') {
      filtered = filtered.filter((p) => p.isLiked);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand?.toLowerCase().includes(query) ||
          p.category?.toLowerCase().includes(query)
      );
    }

    return filtered;
  },
}));
