import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Product } from "@/types/product";
import { useCatalogStore } from "@/store/useCatalogStore";
import { HeartFilledIcon, HeartOutlineIcon } from "@/components/icons/HeartIcons";
import { CartIcon, CartCheckIcon, CartDisabledIcon } from "@/components/icons/CartIcons";
import Image from "next/image";

interface ProductsListProps {
    products: Product[];
}


export function ProductsList({ products }: ProductsListProps) {
    const { favorites, toggleFavoriteItem, addOrOpenCart, isInCart } = useCatalogStore();
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((product: Product) => (
                <Card key={product.id} hover={true}>

                    <CardHeader className="relative">
                        <div className="absolute top-2 right-2 z-10">
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => toggleFavoriteItem(product.id)}
                                className="bg-white/80 backdrop-blur-sm hover:bg-white/90"
                            >
                                {favorites.has(product.id) ? (
                                    <HeartFilledIcon className="text-yellow-500" />
                                ) : (
                                    <HeartOutlineIcon className="text-yellow-500" />
                                )}
                            </Button>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="relative w-64 h-64">
                                <Image
                                    src={product.image || "/file.svg"}
                                    alt={product.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <h3 className="text-lg font-semibold text-black flex-1 mt-3">
                                {product.title}
                            </h3>
                        </div>
                    </CardHeader>

                    <CardContent>
                        <div className="flex flex-col justify-between h-full">
                            <div>
                                <div className="flex justify-between items-start mb-3">
                                    <Badge variant={product.inStock ? "success" : "danger"} size="sm">
                                        {product.inStock ? "In Stock" : "Out of Stock"}
                                    </Badge>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-sm text-zinc-600">
                                        Category: <span className="text-zinc-900 font-medium">{product.category}</span>
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-zinc-600">Rating:</span>
                                        <Badge variant="warning" size="sm">
                                            ★ {product.rating}
                                        </Badge>
                                    </div>

                                    <div className="flex flex-wrap gap-1">
                                        {product.tags.map((tag) => (
                                            <Badge key={tag} variant="secondary" size="sm">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>

                    <CardFooter className="flex justify-between items-center mt-auto">
                        <div className="text-2xl font-bold text-green-600">
                            ${product.price.toFixed(2)}
                        </div>
                        <Button
                            size="sm"
                            variant={product.inStock ? "primary" : "secondary"}
                            onClick={() => addOrOpenCart(product.id)}
                            disabled={!product.inStock}
                            className="min-w-10 h-10 p-0"
                        >
                            {!product.inStock ? (
                                <CartDisabledIcon className="text-red-500" />
                            ) : isInCart(product.id) ? (
                                <CartCheckIcon className="text-green-600" />
                            ) : (
                                <CartIcon className="text-green-600" />
                            )}
                        </Button>
                    </CardFooter>
                </Card>
            ))}

        </div>
    );
}
