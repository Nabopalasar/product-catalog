import { Input } from "@/components/ui/Input";
import { Dropdown } from "@/components/ui/Dropdown";
import { useCatalogStore } from "@/store/useCatalogStore";

interface FiltersProps {
    search: string;
    onSetSearch: (value: string) => void;
}


export function Filters({ search, onSetSearch }: FiltersProps) {
    const {
        onlyInStock,
        onlyFavorites,
        toggleStock,
        toggleFavorites,
        setSortBy,
        setCategory,
        sortBy,
        category
    } = useCatalogStore();

    const sortOptions: Array<{ value: 'none' | 'price-asc' | 'price-desc' | 'rating' | 'title', label: string }> = [
        { value: 'none', label: 'Default' },
        { value: 'price-asc', label: 'Price: Low to High' },
        { value: 'price-desc', label: 'Price: High to Low' },
        { value: 'rating', label: 'Highest Rated' },
        { value: 'title', label: 'Alphabetical' }
    ];

    const categoryOptions: Array<{ value: 'all' | 'laptop' | 'phone' | 'headphones' | 'accessories', label: string }> = [
        { value: 'all', label: 'All Categories' },
        { value: 'laptop', label: 'Laptops' },
        { value: 'phone', label: 'Phones' },
        { value: 'headphones', label: 'Headphones' },
        { value: 'accessories', label: 'Accessories' }
    ];
    return (
        <>
            <div className="flex flex-col mb-3">
                <Input
                className="mb-3"
                    placeholder="Search..."
                    value={search}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSetSearch(e.target.value)}
                />
                <label>
                    <input
                        type="checkbox"
                        className="mr-3"
                        checked={onlyInStock}
                        onChange={toggleStock}
                    />
                    Search just in stock
                </label>
                <label>
                    <input
                        type="checkbox"
                        className="mr-3"
                        checked={onlyFavorites}
                        onChange={toggleFavorites}
                    />
                    Search just in favorites
                </label>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <span className="text-sm font-medium text-gray-700">Sort by:</span>
                <Dropdown
                    options={sortOptions}
                    value={sortBy}
                    onSelect={setSortBy}
                    placeholder="Select sort"
                    size="sm"
                />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                <span className="text-sm font-medium text-gray-700">Category:</span>
                <Dropdown
                    options={categoryOptions}
                    value={category}
                    onSelect={setCategory}
                    placeholder="Select category"
                    size="sm"
                />
            </div>
        </>
    )
}