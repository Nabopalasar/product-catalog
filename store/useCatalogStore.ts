import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CatalogStore } from "@/types/catalog";

export const useCatalogStore = create<CatalogStore>()(
    persist(
        (set, get) => ({
            search: "",
            category: "all",
            sortBy: "none", // price-asc | price-desc | rating | title
            onlyInStock: false,
            onlyFavorites: false,
            favorites: new Set(),
            cart: {}, // { productId: count }
            modalOpen: false,
            checkoutStep: "cart",

            // --- actions ---
            setSearch: (value) => set({ search: value }),
            setCategory: (value) => set({ category: value }),
            setSortBy: (value) => set({ sortBy: value }),
            toggleStock: () => set((s) => ({ onlyInStock: !s.onlyInStock })),
            toggleFavorites: () =>
                set((s) => ({ onlyFavorites: !s.onlyFavorites })),

            toggleFavoriteItem: (id) =>
                set((s) => {
                    const newFavorites = new Set(s.favorites);
                    if (newFavorites.has(id)) newFavorites.delete(id);
                    else newFavorites.add(id);
                    return { favorites: newFavorites };
                }),

            addToCart: (id) =>
                set((s) => ({
                    cart: { ...s.cart, [id]: (s.cart[id] || 0) + 1 },
                })),

            removeFromCart: (id) =>
                set((s) => {
                    const newCart = { ...s.cart };
                    if (newCart[id] > 1) newCart[id] -= 1;
                    else delete newCart[id];
                    return { cart: newCart };
                }),

            removeItemFromCart: (id) =>
                set((s) => {
                    const newCart = { ...s.cart };
                    delete newCart[id];
                    return {cart: newCart};
                }),

            addOrOpenCart: (id) =>
                set((s) => {
                    const quantity = s.cart[id] || 0;

                    if (quantity === 0) {
                        return {
                            cart: { ...s.cart, [id]: 1 }
                        };
                    } else return { modalOpen: !s.modalOpen }
                }),

            resetCart: () => set({ cart: {} }),

            isInCart: (id: string) => {
                return (get().cart[id] || 0) > 0;
            },

            toggleModalOpen: () => set((s) => ({ modalOpen: !s.modalOpen })),
            setCheckoutStep: (step) => set({ checkoutStep: step }),
        }),
        {
            name: "catalog-storage", // ключ localStorage
            partialize: (state) => ({ 
                cart: state.cart, 
                favorites: Array.from(state.favorites) // конвертируем Set в массив
            }),
            // Десериализация favorites обратно в Set
            onRehydrateStorage: () => (state) => {
                if (state?.favorites) {
                    state.favorites = new Set(state.favorites);
                }
            }
        }
    )
);
