export function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 px-4 mt-auto">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">О компании</h3>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            Современный интернет-магазин с широким ассортиментом товаров
                            высокого качества по доступным ценам.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Быстрые ссылки</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Каталог</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Акции</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Доставка</a></li>
                            <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Оплата</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Контакты</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p>📧 info@shop.com</p>
                            <p>📞 +8 (010) 110-00-11</p>
                            <p>📍 Украина, ул. Уличная, 1</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 mt-8 pt-6">
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © 2026 Shop. Все права защищены.
                        </p>
                        <div className="flex space-x-4 text-sm">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">Политика конфиденциальности</a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">Условия использования</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}