# Лабораторная работа №7. Работа с базой данных (SQLite) и CRUD-операции

## Цель

Изучить основы работы с реляционными БД, выполнить CRUD-операции и
интегрировать их с Express

## Задание

- Создать базу данных SQLite и таблицу (например, tasks или users ).
- Написать функции для создания, чтения, обновления и удаления записей.
- Интегрировать эти функции в Express-маршруты (например, /api/tasks ).

**Вариант 14. Тема «Фотографии в альбоме» (порядок сортировки)**
Сущность: **photos**. Поля: **id**, **album_id**, **filename**, **caption**, **sort_order**. Маршруты: `GET
/api/photos`, `POST`, `PUT` (изменение sort_order), `DELETE`. Логика: `query ?album_id=2` фильтрует фото альбома. Сортировка по sort_order ASC. Ошибки: отрицательный
**sort_order** → `400`. Дополнительно: при удалении фото перенумеровывать **sort_order**
оставшихся (транзакция).

## Тестирование

**Добавление фото:**
```js
fetch('/api/photos', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        album_id: 1,
        filename: 'photo1.jpg',
        caption: 'Моё фото',
        sort_order: 0
    })
})
.then(async r => console.log(r.status, await r.json()));
```

**Изменение `sort_order`:**
```js
fetch('/api/photos/2', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sort_order: 0 })
})
.then(async r => console.log(r.status, await r.json()));
```

**Удаление фото:**
```js
fetch('/api/photos/2', {
    method: 'DELETE'
})
.then(async r => console.log(r.status, await r.json()));
```

**Проверка ошибки `400`:**
```js
fetch('/api/photos/1', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sort_order: -1 })
})
.then(async r => console.log(r.status, await r.json()));
```

## Результат

- БД и таблица созданы.
- CRUD-функции реализованы и модульны.
- REST-маршруты работают.

# Инструкции

## Инструкция по запуску

1. Установить Node.js с сайта https://nodejs.org/.
2. Скачать проект с GitHub или скопировать его папку на компьютер.
3. Открыть терминал в папке проекта.
4. Выполнить команду для установки всех зависимостей из package.json: 
   ```
   npm install
   ```
   
   Эта команда установит Express, better-sqlite3 и остальные необходимые пакеты.
5. Запустить сервер:
   ```
   npm start
   ```
6. Открыть в браузере адрес: http://localhost:3000

## Остановка сервера

В терминале нажать сочетание клавиш `C + Ctrl` (`C + Control`)

## API

- Случайная цитата: http://localhost:3000/api/quote
- С фильтрацией по языку http://localhost:3000/api/quote?lang=en
- Таблица фото http://localhost:3000/api/photos
- С фильтрацией по альбому http://localhost:3000/api/photos?album_id=1