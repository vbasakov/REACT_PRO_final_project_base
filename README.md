# Итоговый проект — интернет-магазин

Интернет-магазин еды для собак на **React 19 (TypeScript)** + Redux Toolkit / RTK Query + React Router v6 + MUI + react-hook-form/yup.

## Что сделано

1. **React.Portal модалка** (`src/shared/ui/Modal`) — форма отзыва открывается в модалке, которая рендерится через `createPortal` в `#modal-root` (добавлен в `public/index.html`). Закрытие по крестику, клику по overlay и клавише ESC. При открытии фокус ставится на крестик через `useRef` + `focus()`, при закрытии возвращается на элемент-триггер.
2. **React 19 hook `useOptimistic`** (`src/shared/ui/LikeButton`) — лайк на карточке/товаре переключается мгновенно (оптимистично), до ответа сервера. Актуальное состояние возвращает RTK Query через `invalidatesTags: ['Products']`. Есть обработка ошибки (тостер).
3. **`useRef`** — автофокус на поле email в формах входа/регистрации при монтировании; счётчик открытий модалки хранится в ref (без лишних ререндеров).
4. **Redux Toolkit + RTK Query** — срезы user/products/cart, запросы (товары, лайки, авторизация). Типизированные `useAppSelector`/`useAppDispatch`.
5. **React Router v6** (`createBrowserRouter`) — каталог, карточка товара, корзина, избранное, профиль, вход/регистрация, страница 404.
6. **Фичи курса** — поиск с debounce и query-параметрами, инфинит-скролл (Intersection Observer), корзина со счётчиком количества, защита через HOC, формы через react-hook-form + yup.

## Структура папок

```
src/
  app/            — корневой компонент App, точка входа
  shared/         — переиспользуемое
    ui/           — презентационные компоненты (Card, Logo, Rating, Modal, Spinner, ...)
    store/        — Redux slices, RTK Query API, HOC, хуки (WithProtection, utils)
    hooks/        — общие хуки (usePagination, useDebounce, useAddToCart)
    utils/        — утилиты, типы
  widgets/        — композиционные блоки (Header, Footer, CardList, SignInForm, ReviewList)
  pages/          — страницы приложения (HomePage, ProductPage, CartPage, ProfilePage, ...)
```

## Демонстрация

- **Модалка через Portal** — на странице товара кнопка «Оставить отзыв» → портальная модалка с формой отзыва. Закрывается по крестику, клику по затемнению и клавише ESC; фокус при открытии на крестике (через `useRef`), при закрытии возвращается на кнопку.
- **Оптимистичный UI (useOptimistic)** — клик по лайку на карточке/странице товара мгновенно переключает иконку до ответа сервера; актуальные данные приходят через RTK Query.
- **Автофокус (useRef)** — на страницах входа и регистрации фокус сразу встаёт в поле email.

## Запуск

- `npm i` — установка зависимостей
- `npm run start` — dev-сервер (http://localhost:8080)
- `npm run build` — продакшен-сборка