# В клетку

Тренировка-игра для телефона: за 30 минут нужно закрасить всё поле.
Размер поля выбирается перед игрой: 200, 300, 400 или своё число клеточек.
Сделал подход, нажал «Атаковать», ввёл число, и столько клеточек закрасилось.

React, TypeScript, Vite. Сервера нет: история хранится в localStorage браузера.

## Запуск

```
npm install
npm run dev
```

`npm test` запускает тесты, `npm run build` собирает сайт в `dist`.
При пуше в `main` сайт сам публикуется на GitHub Pages.

## Где что менять

| Что | Где |
| --- | --- |
| Варианты размера поля, длительность, выбор генератора | `src/config/game.ts` |
| Форма поля (неровности контура) | `src/services/field/blobGenerator.ts` |
| Порядок закрашивания | `src/services/field/spreadOrder.ts` |
| Правила игры | `src/services/game/session.ts` |
| История | `src/services/history/index.ts` |
| Тексты и языки | `src/i18n` |
| Цвета | начало `src/styles.css` |

### Новый алгоритм поля

1. Напиши функцию типа `ShapeGenerator`: она получает количество клеток и возвращает их координаты.
2. Добавь её в `generators` в `src/services/field/index.ts`.
3. Укажи её имя в `fieldGenerator` в `src/config/game.ts`.
