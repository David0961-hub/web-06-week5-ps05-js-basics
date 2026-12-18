# README — PS05: JavaScript basics

Одна интерактивная страница с пятью секциями. Каждая секция закрывает темы
недели: переменные `const`/`let` и приведение типов (`Number()`, `String()`,
`Boolean()`, `parseInt`, `parseFloat`, `===`, `Number.isNaN`), операторы `??`
и `?.` с коротким замыканием, guard clauses и `switch`, циклы `for...of` /
`for...in` (с `Object.hasOwn`) и методы массивов `map`, `filter`, `reduce`,
а также работа с DOM и валидация формы с `aria-invalid`,
`aria-live="polite"` и JSON-превью в `<pre>`.

## Как открыть

Файлы лежат по относительным путям, поэтому достаточно открыть `index.html`
в браузере двойным кликом. Если браузер ругается на скрипт, запусти
локальный сервер:

```bash
cd 06-week5-ps05-js-basics
python3 -m http.server 8000
```

и открой `http://localhost:8000`.

## Что посмотреть в коде

- `js/app.js`, функция `convert` — приведение типов и сравнение через `===`;
- `describeScore` — `??`, `?.` и проверка `window.localStorage` перед записью;
- `planPrice` — ранние `return` вместо вложенных `if` + `switch`;
- `analyseNumbers` — `for...of`, `for...in` с `Object.hasOwn`,
  `map` / `filter` / `reduce`;
- обработчик `submit` — проверка полей, `aria-invalid`, статус в
  `aria-live` и `JSON.stringify` в `<pre>`.

Имена переменных в `lowerCamelCase`, `var` не используется.

## Данные студента в файлах

- В футере `index.html`: подставлено `Yuhta, group CS-1-26`.
