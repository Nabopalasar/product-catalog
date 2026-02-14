"use client";
import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { Filters } from "./Filters";
import { ProductsList } from "./ProductsList";
import { useProducts } from "@/hooks/useProducts";
import { selectFilteredProducts } from "@/lib/utils/selectFilteredProducts";
import { useCatalogStore } from "@/store/useCatalogStore";
import { CheckoutModal } from "../cart/CheckoutModal";
import { Product } from "@/types/product";


function Catalog() {
    // State 
    const search = useCatalogStore((s) => s.search);
    const setSearch = useCatalogStore((s) => s.setSearch);
    const [inputValue, setInputValue] = useState(search);

    // get product list
    const products: Product[] = useProducts("http://localhost:4000/products");

    // debounce search input
    const debounceSearch = useDebounce(inputValue, 800);

    useEffect(() => {
        setSearch(debounceSearch);
    }, [debounceSearch, setSearch]);
 
    // Products filter
    const filteredProducts = selectFilteredProducts(products, {
        search,
        category: useCatalogStore((s) => s.category),
        sortBy: useCatalogStore((s) => s.sortBy),
        onlyInStock: useCatalogStore((s) => s.onlyInStock),
        onlyFavorites: useCatalogStore((s) => s.onlyFavorites),
        favorites: useCatalogStore((s) => s.favorites)
    });

  
    return (
        <>
            <section className="p-10">

                <Filters
                    search={inputValue}
                    onSetSearch={setInputValue}
                />

                <ProductsList
                    products={filteredProducts}
                />

            </section>

            <CheckoutModal products={products} />
        </>
    )
}

export default Catalog;