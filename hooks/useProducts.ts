import { useState, useEffect } from "react";
import { Product } from "@/types/product";

export const useProducts = (url = "http://localhost:4000/products"): Product[] => {
    const [products, setProducts] = useState<Product[]>([]);

    useEffect(() => {
        fetch(url)
            .then(res => res.json())
            .then(data => setProducts(data || []))
            .catch(err => console.error(err));
    }, [url]);

    return products;
}