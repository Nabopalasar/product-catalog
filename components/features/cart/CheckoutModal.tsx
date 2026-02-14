import { useCatalogStore } from "@/store/useCatalogStore";
import { Cart } from "./Cart";
import { CheckoutForm } from "./CheckoutForm";
import { CheckoutConfirmation } from "./CheckoutConfirmation";
import { Product } from "@/types/product";

interface CheckoutModalProps {
    products: Product[];
}

export function CheckoutModal({ products }: CheckoutModalProps) {
    const modalOpen = useCatalogStore((s) => s.modalOpen);
    const checkoutStep = useCatalogStore((s) => s.checkoutStep);
    const cart = useCatalogStore((s) => s.cart);
    const toggleModalOpen = useCatalogStore((s) => s.toggleModalOpen);
    const setCheckoutStep = useCatalogStore((s) => s.setCheckoutStep);
    const addToCart = useCatalogStore((s) => s.addToCart);
    const removeFromCart = useCatalogStore((s) => s.removeFromCart);
    const resetCart = useCatalogStore((s) => s.resetCart);

    if (!modalOpen) return null;

    const renderContent = () => {
        switch (checkoutStep) {
            case "cart":
                return (
                    <Cart
                        cartState={cart}
                        products={products}
                        onAddToCart={addToCart}
                        onRemoveFromCart={removeFromCart}
                        resetCart={resetCart}
                    />
                );
            case "form":
                return <CheckoutForm products={products} />;
            case "comfirmation":
                return <CheckoutConfirmation />;
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
                    <h2 className="text-xl font-semibold">
                        {checkoutStep === "cart" && "Корзина"}
                        {checkoutStep === "form" && "Оформление заказа"}
                        {checkoutStep === "comfirmation" && "Подтверждение"}
                    </h2>
                    <button
                        onClick={() => {
                            toggleModalOpen();
                            if (checkoutStep !== "cart") {
                                setCheckoutStep("cart");
                            }
                        }}
                        className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                    >
                        ×
                    </button>
                </div>
                
                {renderContent()}
            </div>
        </div>
    );
}
