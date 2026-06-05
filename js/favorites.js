// favorites.js
// Handles adding, removing, and checking favorites

function addToFavorites(book) {
    const favorites = loadFavorites();
    if (favorites.some(fav => fav.key === book.key)) {
        return false;
    }
    favorites.push({
        key: book.key,
        title: book.title,
        author: book.author,
        coverUrl: book.coverUrl,
        year: book.year,
        addedAt: new Date().toISOString()
    });
    return saveFavorites(favorites);
}

function removeFromFavorites(bookKey) {
    const favorites = loadFavorites();
    const filtered = favorites.filter(book => book.key !== bookKey);
    if (filtered.length === favorites.length) {
        return false;
    }
    return saveFavorites(filtered);
}

function isFavorite(bookKey) {
    const favorites = loadFavorites();
    return favorites.some(book => book.key === bookKey);
}

function getAllFavorites() {
    return loadFavorites();
}

function getFavoritesCount() {
    return loadFavorites().length;
}
