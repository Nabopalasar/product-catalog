interface OrderData {
    customerInfo: {
        name: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        zipCode: string;
    };
    orderItems: Array<{
        productId: string;
        title: string;
        price: number;
        count: number;
        totalPrice: number;
    }>;
    totalSum: number;
}

export async function sendOrderToTelegram(orderData: OrderData): Promise<boolean> {
    try {
        const BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
        const CHAT_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID;

        if (!BOT_TOKEN || !CHAT_ID) {
            console.error('Telegram credentials not found');
            return false;
        }

        // Формируем сообщение для Telegram
        const message = formatOrderMessage(orderData);

        const response = await fetch(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: message,
                    parse_mode: 'HTML',
                }),
            }
        );

        if (!response.ok) {
            const responseData = await response.json();
            throw new Error(`Telegram API error: ${response.statusText} - ${JSON.stringify(responseData)}`);
        }

        console.log('Order sent to Telegram successfully');
        return true;

    } catch (error) {
        console.error('Error sending order to Telegram:', error);
        return false;
    }
}

function formatOrderMessage(orderData: OrderData): string {
    const { customerInfo, orderItems, totalSum } = orderData;

    let message = '<b>🛒 НОВЫЙ ЗАКАЗ</b>\n\n';
    
    message += '<b>👤 Информация о клиенте:</b>\n';
    message += `Имя: ${customerInfo.name}\n`;
    message += `Email: ${customerInfo.email}\n`;
    message += `Телефон: ${customerInfo.phone}\n`;
    message += `Адрес: ${customerInfo.address}, ${customerInfo.city}, ${customerInfo.zipCode}\n\n`;
    
    message += '<b>📦 Товары в заказе:</b>\n';
    
    orderItems.forEach((item, index) => {
        message += `\n${index + 1}. ${item.title}\n`;
        message += `   • Цена: $${item.price.toFixed(2)}\n`;
        message += `   • Количество: ${item.count}\n`;
        message += `   • Сумма: $${item.totalPrice.toFixed(2)}\n`;
    });
    
    message += `\n<b>💰 Общая сумма: $${totalSum.toFixed(2)}</b>\n`;
    message += '\n⏰ Время заказа: ' + new Date().toLocaleString('ru-RU');

    return message;
}
