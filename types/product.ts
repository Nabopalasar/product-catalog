export interface Product {
  id: string;
  title: string;
  category: string;
  rating: number;
  tags: string[];
  price: number;
  inStock: boolean;
  image?: string;
}

export interface CartState {
  [productId: string]: number;
}

export interface CatalogFilters {
  search: string;
  onlyInStock: boolean;
  onlyFavorites: boolean;
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'title' | 'none';
  category: 'all' | 'laptop' | 'phone' | 'headphones' | 'accessories';
  favorites: Set<string>;
}
