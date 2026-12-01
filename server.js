
const express = require('express');
const path = require('path');
const db = require('./database');

const {
    getPhotos,
    addPhoto,
    updatePhoto,
    deletePhoto
} = require('./photoModel');

const app = express();
const PORT = 3000;

// Для чтения JSON из тела POST и PUT запросов.
app.use(express.json());

// Раздача статических файлов из папки public
app.use(express.static(path.join(__dirname, 'public')));

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Страница "О себе"
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// API генератора цитат
app.get('/api/quote', (req, res) => {
    const quotes = [
        {
            text: 'Design is intelligence made visible.',
            author: 'Alina Wheeler',
            lang: 'en'
        },
        {
            text: 'Simplicity is the ultimate sophistication.',
            author: 'Leonardo da Vinci',
            lang: 'en'
        },
        {
            text: 'Дизайн — это не просто то, как вещь выглядит. Дизайн — это то, как она работает.',
            author: 'Steve Jobs',
            lang: 'ru'
        },
        {
            text: 'Хороший дизайн очевиден. Великий дизайн прозрачен.',
            author: 'Joe Sparano',
            lang: 'ru'
        }
    ];

    const lang = req.query.lang;

    let filteredQuotes = quotes;

    if (lang === 'en' || lang === 'ru') {
    filteredQuotes = quotes.filter(quote => quote.lang === lang);
}

    if (filteredQuotes.length === 0) {
        return res.status(500).json({
            error: 'No quotes available'
        });
    }

    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    const randomQuote = filteredQuotes[randomIndex];

    res.json({
        text: randomQuote.text,
        author: randomQuote.author,
        lang: randomQuote.lang
    });
});

// Получить фотографии
app.get('/api/photos', (req, res) => {
    const photos = getPhotos(req.query.album_id);
    res.json(photos);
});

// Добавить фотографию
app.post('/api/photos', (req, res) => {
    const { album_id, filename, caption, sort_order = 0 } = req.body;

    if (album_id === undefined || !filename || !Number.isInteger(sort_order) || sort_order < 0) {
        return res.status(400).json({ error: 'Некорректные данные' });
    }

    const result = addPhoto({ album_id, filename, caption, sort_order });
    res.status(201).json({ id: result.lastInsertRowid });
});

// Изменить порядок фотографии
app.put('/api/photos/:id', (req, res) => {
    const { sort_order } = req.body;

    if (!Number.isInteger(sort_order) || sort_order < 0) {
        return res.status(400).json({ error: 'Некорректный sort_order' });
    }

    const result = updatePhoto(req.params.id, sort_order);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Фотография не найдена' });
    }

    res.json({ message: 'Порядок обновлён' });
});

// Удалить фотографию
app.delete('/api/photos/:id', (req, res) => {
    if (!deletePhoto(req.params.id)) {
        return res.status(404).json({ error: 'Фотография не найдена' });
    }

    res.json({ message: 'Фотография удалена' });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
