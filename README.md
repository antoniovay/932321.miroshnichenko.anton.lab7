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