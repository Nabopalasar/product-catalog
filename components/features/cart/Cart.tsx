import { Title } from "@/components/ui/Title"
import { Button } from "@/components/ui/Button";
import { useCatalogStore } from "@/store/useCatalogStore";
import { Product } from "@/types/product";
import Image from "next/image";
import { TrashIcon } from "@/components/icons/TrashIcon";


interface CartProps {
    cartState: Record<string, number>;
    products: Product[];
    onAddToCart: (productId: string) => void;
    onRemoveFromCart: (productId: string) => void;
    resetCart: () => void;
}


export function Cart({
    cartState,
    products,
    onAddToCart,
    onRemoveFromCart,
    resetCart
}: CartProps) {

    const productMap = Object.fromEntries(products.map((p: Product) => [p.id, p]));

    const totalSum = Object.entries(cartState).reduce((sum: number, [id, count]) => {
        const product = productMap[id];
        return product ? sum + product.price * count : sum;
    }, 0);

    const removeItemFromCart = useCatalogStore((s) => s.removeItemFromCart);
    const setCheckoutStep = useCatalogStore((s) => s.setCheckoutStep);

    return (
        <section className="p-10">

            <div className="flex justify-between items-center">
                <Title text="Cart" />
                <Button size="sm" variant="secondary" onClick={() => resetCart()}>
                   Clear cart <TrashIcon className="text-red-500" />
                </Button>
            </div>

            <ul>
                {Object.entries(cartState).map(([id, count]) => {
                    const product = productMap[id];

                    if (!product) return null;

                    return (
                        <li key={id} className="py-3 border-b border-b-zinc-400">
                            <div className="flex gap-5 justify-between items-center text-zinc-800">
                                <div className="flex flex-1 items-center gap-1">
                                    <Image
                                        src={product.image || "/file.svg"}
                                        alt={product.title}
                                        width={30}
                                        height={30}
                                        className="object-cover"
                                        unoptimized
                                    />
                                    <div className="font-semibold">{product.title}</div>
                                </div>

                                <div className="flex gap-3 items-center">
                                    <Button size="sm" variant="secondary" onClick={() => onRemoveFromCart(product.id)}>-</Button>
                                    <div>count: <span className="text-yellow-500">{count}</span></div>
                                    <Button size="sm" variant="secondary" onClick={() => onAddToCart(product.id)}>+</Button>
                                </div>

                                <div className="flex gap-2 items-center text-green-500">
                                    <span className="min-w-20">${(product.price * count).toFixed(2)}</span>
                                    <Button size="sm" variant="secondary" onClick={() => removeItemFromCart(product.id)}>
                                        <TrashIcon className="text-red-500" />
                                    </Button>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>

            <div className="font-bold text-green-500 text-xl mb-4">Total: <span className="text-green-500">${totalSum.toFixed(2)}</span></div>
            
            {Object.keys(cartState).length > 0 && (
                <Button 
                    variant="primary" 
                    className="w-full"
                    onClick={() => {
                        setCheckoutStep("form");
                    }}
                >
                    Оформить заказ
                </Button>
            )}
        </section>
    )
}