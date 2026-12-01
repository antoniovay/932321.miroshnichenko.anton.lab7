const db = require('./database');

// Получить фотографии
function getPhotos(albumId) {
    if (albumId !== undefined) {
        return db.prepare(`
            SELECT * FROM photos
            WHERE album_id = ?
            ORDER BY sort_order ASC, id ASC
        `).all(albumId);
    }

    return db.prepare(`
        SELECT * 
        FROM photos
        ORDER BY sort_order ASC, id ASC
    `).all();
}

// Добавить фотографию
function addPhoto(photo) {
    const { album_id, filename, caption, sort_order = 0 } = photo;

    return db.prepare(`
        INSERT INTO photos (album_id, filename, caption, sort_order)
        VALUES (?, ?, ?, ?)
    `).run(album_id, filename, caption || null, sort_order);
}

// Изменить порядок фотографии
function updatePhoto(id, sort_order) {
    return db.prepare(`
        UPDATE photos 
        SET sort_order = ?
        WHERE id = ?
    `).run(sort_order, id);
}

// Удалить фотографию и перенумеровать оставшиеся
function deletePhoto(id) {
    const transaction = db.transaction(() => {
        const photo = db.prepare(`
            SELECT album_id 
            FROM photos 
            WHERE id = ?
        `).get(id);

        if (!photo) return false;

        db.prepare('DELETE FROM photos WHERE id = ?').run(id);

        const photos = db.prepare(`
            SELECT id FROM photos
            WHERE album_id = ?
            ORDER BY sort_order ASC, id ASC
        `).all(photo.album_id);

        const update = db.prepare(`
            UPDATE photos 
            SET sort_order = ? 
           WHERE id = ?
        `);

        photos.forEach((item, index) => update.run(index, item.id));

        return true;
    });

    return transaction();
}

module.exports = {
    getPhotos,
    addPhoto,
    updatePhoto,
    deletePhoto
};