import { Product, CatalogFilters } from "@/types/product";

// Простая функция для поиска по тексту
const matchByOrder = (text: string, query: string): boolean => {
    return text.toLowerCase().includes(query.toLowerCase());
};

export function selectFilteredProducts(products: Product[], filters: CatalogFilters): Product[] {
    const { search, category, sortBy, onlyInStock, onlyFavorites, favorites } = filters;

    let result = products;

    if (search) {
        result = result.filter(item =>
            matchByOrder(`${item.title} ${item.category} ${item.tags.join(" ")}`, search)
        );
    }

    if (onlyInStock) {
        result = result.filter(item => item.inStock)
    }

    if (category && category !== "all") {
        result = result.filter(item => item.category === category);
    }

    if (onlyFavorites) {
        result = result.filter(item => favorites.has(item.id));
    }

    switch (sortBy) {
        case "price-asc":
            result = [...result].sort((a, b) => a.price - b.price); //check toSorted method
            break;
        case "price-desc":
            result = [...result].sort((a, b) => b.price - a.price);
            break;
        case "rating":
            result = [...result].sort((a, b) => b.rating - a.rating);
            break;
        case "title":
            result = [...result].sort((a, b) => a.title.localeCompare(b.title));
            break;
        default:
            break;
    }

    return result;
}
