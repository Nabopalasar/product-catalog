import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useCatalogStore } from "@/store/useCatalogStore";

export function CheckoutConfirmation() {
    const resetCart = useCatalogStore((s) => s.resetCart);
    const toggleModalOpen = useCatalogStore((s) => s.toggleModalOpen);
    const setCheckoutStep = useCatalogStore((s) => s.setCheckoutStep);

    const handleComplete = () => {
        resetCart();
        toggleModalOpen();
        setCheckoutStep("cart");
    };

    return (
        <div className="p-6 text-center">
            <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                        className="w-8 h-8 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <Title text="Заказ оформлен!" />
                <p className="text-gray-600 mt-2">
                    Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время для подтверждения.
                </p>
            </div>

            <Button
                variant="primary"
                onClick={handleComplete}
                className="w-full"
            >
                Продолжить покупки
            </Button>
        </div>
    );
}
