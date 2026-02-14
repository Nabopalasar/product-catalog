# Архитектура проекта

## Объяснение новой структуры папок

Ваш проект теперь имеет правильную и масштабируемую архитектуру, соответствующую лучшим практикам React/Next.js разработки.

### 📁 Структура папок

```
my-app/
├── app/                    # Next.js App Router
│   ├── globals.css        # Глобальные стили
│   ├── layout.tsx         # Корневой layout
│   └── page.tsx           # Главная страница
├── components/             # Все React компоненты
│   ├── ui/                # Переиспользуемые UI компоненты
│   │   ├── Button.tsx     # Кнопка
│   │   ├── Input.tsx      # Поле ввода
│   │   ├── Modal.tsx      # Модальное окно
│   │   └── Title.tsx      # Заголовок
│   ├── layout/            # Компоненты компоновки
│   │   ├── Header.tsx     # Шапка сайта
│   │   └── Footer.tsx     # Подвал сайта
│   ├── features/          # Фичи (бизнес-логика)
│   │   ├── cart/          # Корзина
│   │   │   └── Cart.tsx   # Компонент корзины
│   │   └── catalog/       # Каталог товаров
│   │       ├── Catalog.tsx      # Главная страница каталога
│   │       ├── Filters.tsx      # Фильтры
│   │       └── ProductsList.tsx # Список товаров
│   └── shared/            # Общие компоненты (для будущего)
│       └── ErrorBoundary.tsx
├── lib/                   # Утилиты и конфигурации
│   ├── utils/             # Утилиты
│   │   └── selectFilteredProducts.ts
│   ├── styles/            # Стили компонентов
│   │   ├── button.styles.ts
│   │   └── input.styles.ts
│   └── constants.ts       # Константы (для будущего)
├── store/                 # Управление состоянием
│   └── useCatalogStore.ts # Zustand store
├── hooks/                 # Кастомные хуки
│   └── useCart.ts         # Хуки для корзины (для будущего)
├── types/                 # TypeScript типы
│   └── product.ts         # Типы продуктов
├── public/                # Статические файлы
│   ├── favicon.ico
│   └── next.svg
└── data/                  # Данные и моки
    └── db.json            # JSON Server данные
```

### 🎯 Принципы организации

#### 1. **Разделение по ответственности**
- **ui/** - чистые переиспользуемые компоненты без бизнес-логики
- **features/** - компоненты с бизнес-логикой, сгруппированные по фичам
- **layout/** - компоненты для структуры страницы

#### 2. **Абсолютные импорты**
Используются пути с `@/` для чистоты и читаемости:
```typescript
import { Button } from "@/components/ui/Button";
import { Cart } from "@/components/features/cart/Cart";
import { useCatalogStore } from "@/store/useCatalogStore";
```

#### 3. **TypeScript типы**
Все типы вынесены в `types/` для переиспользования.

### 📋 Рекомендации для дальнейшей разработки

#### Создание новых компонентов

1. **UI компоненты** (если переиспользуемый):
   ```bash
   # Создать в components/ui/
   touch components/ui/LoadingSpinner.tsx
   ```

2. **Фича компоненты** (с бизнес-логикой):
   ```bash
   # Создать новую фичу
   mkdir -p components/features/userProfile
   touch components/features/userProfile/UserProfile.tsx
   ```

3. **Layout компоненты**:
   ```bash
   # Создать в components/layout/
   touch components/layout/Sidebar.tsx
   ```

#### Правила именования

- **Файлы**: PascalCase для компонентов (`UserProfile.tsx`)
- **Папки**: camelCase для фич (`userProfile`), kebab-case для layout
- **Импорты**: Использовать абсолютные пути с `@/`

#### Структура фичи

Каждая фича должна быть самодостаточной:
```
components/features/userProfile/
├── UserProfile.tsx      # Главный компонент
├── UserProfileForm.tsx  # Форма
├── UserProfileAvatar.tsx # Аватар
└── index.ts            # Экспорты для удобства
```

#### Добавление новых утилит

```bash
# Создать утилиту
touch lib/utils/formatPrice.ts
```

#### Добавление новых типов

```bash
# Добавить типы
touch types/user.ts
```

### 🔧 Следующие шаги

1. **Исправить TypeScript ошибки** в компонентах (добавить типы)
2. **Создать index.ts файлы** для удобных экспортов
3. **Добавить константы** в `lib/constants.ts`
4. **Оптимизировать импорты** при необходимости

### 🎨 Преимущества этой архитектуры

- **Масштабируемость**: легко добавлять новые фичи
- **Читаемость**: понятная структура проекта
- **Переиспользование**: UI компоненты легко использовать везде
- **Поддержка**: легко находить и изменять нужный код
- **Тестируемость**: изолированные компоненты легко тестировать
