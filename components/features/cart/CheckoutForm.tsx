import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Title } from "@/components/ui/Title";
import { useCatalogStore } from "@/store/useCatalogStore";
import { Product } from "@/types/product";
import { sendOrderToTelegram } from "@/lib/telegram";

interface CheckoutFormProps {
    products: Product[];
}

interface CheckoutFormData {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
}

export function CheckoutForm({ products }: CheckoutFormProps) {
    const [formData, setFormData] = useState<CheckoutFormData>({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        zipCode: ""
    });

    const setCheckoutStep = useCatalogStore((s) => s.setCheckoutStep);
    const cart = useCatalogStore((s) => s.cart);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Создаем мапу продуктов для быстрого доступа
        const productMap = Object.fromEntries(products.map((p: Product) => [p.id, p]));
        
        // Формируем информацию о товарах в заказе
        const orderItems = Object.entries(cart).map(([id, count]) => {
            const product = productMap[id];
            return {
                productId: id,
                title: product?.title || 'Unknown',
                price: product?.price || 0,
                count: count,
                totalPrice: (product?.price || 0) * count
            };
        });

        // Считаем общую сумму
        const totalSum = orderItems.reduce((sum, item) => sum + item.totalPrice, 0);

        // Отправляем заказ в Telegram
        const orderData = {
            customerInfo: formData,
            orderItems,
            totalSum
        };

        const success = await sendOrderToTelegram(orderData);
        
        if (success) {
            setCheckoutStep("comfirmation");
        } else {
            console.error('Failed to send order to Telegram');
            // Здесь можно добавить уведомление об ошибке
            alert('Произошла ошибка при отправке заказа. Пожалуйста, попробуйте еще раз.');
        }
    };

    const handleInputChange = (field: keyof CheckoutFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [field]: e.target.value
        }));
    };

    return (
        <div className="p-6">
            <Title text="Оформление заказа" />
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Имя</label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange("name")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange("email")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Телефон</label>
                    <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange("phone")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Адрес</label>
                    <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={handleInputChange("address")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Город</label>
                        <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={handleInputChange("city")}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Индекс</label>
                        <input
                            type="text"
                            required
                            value={formData.zipCode}
                            onChange={handleInputChange("zipCode")}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex gap-3 pt-4">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setCheckoutStep("cart")}
                        className="flex-1"
                    >
                        Назад
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        className="flex-1"
                    >
                        Подтвердить заказ
                    </Button>
                </div>
            </form>
        </div>
    );
}
