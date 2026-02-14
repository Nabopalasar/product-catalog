"use client";

import { Button } from "../ui/Button";
import { useCatalogStore } from "@/store/useCatalogStore";

// Простая SVG иконка корзины
const CartIcon = () => (
  <svg 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

export function HeaderClient() {
    const { toggleModalOpen, cart } = useCatalogStore();

    const totalItems = Object.values(cart).reduce((sum, count) => sum + count, 0);

    return (
        <Button onClick={toggleModalOpen} leftIcon={<CartIcon />}>
            {totalItems}
        </Button>
    );
}
