import { StateCreator } from 'zustand';

export interface CatalogState {
  search: string;
  category: "all" | "laptop" | "phone" | "headphones" | "accessories";
  sortBy: "none" | "price-asc" | "price-desc" | "rating" | "title";
  onlyInStock: boolean;
  onlyFavorites: boolean;
  favorites: Set<string>;
  cart: Record<string, number>; // { productId: count }
  modalOpen: boolean;
  checkoutStep: "cart" | "form" | "comfirmation";

}

export interface CatalogActions {
  setSearch: (value: string) => void;
  setCategory: (value: CatalogState["category"]) => void;
  setSortBy: (value: CatalogState["sortBy"]) => void;
  toggleStock: () => void;
  toggleFavorites: () => void;
  toggleFavoriteItem: (id: string) => void;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  removeItemFromCart: (id: string) => void;
  addOrOpenCart: (id: string) => void;
  resetCart: () => void;
  isInCart: (id: string) => boolean;
  toggleModalOpen: () => void;
  setCheckoutStep: (step: CatalogState["checkoutStep"]) => void;
}

export type CatalogStore = CatalogState & CatalogActions;

export type CatalogStoreCreator = StateCreator<
  CatalogStore,
  [],
  [["zustand/persist", { cart: Record<string, number>; favorites: string[] }]]
>;
