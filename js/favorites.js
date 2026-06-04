// ============================================
// FAVORITES MODULE
// ============================================

const STORAGE_KEY = 'bookExplorerFavorites';
let favoritesCache = null;

function loadFavorites() {
    if (favoritesCache !== null) {
        return favoritesCache;
    }
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        favoritesCache = stored ? JSON.parse(stored) : [];
        return favoritesCache;
    } catch (error) {
        console.error('Error loading favorites:', error);
        favoritesCache = [];
        return favoritesCache;
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        favoritesCache = favorites;
        updateFavoritesCount();
        return true;
    } catch (error) {
        console.error('Error saving favorites:', error);
        if (error.name === 'QuotaExceededError') {
            alert('Unable to save favorites. Storage is full.');
        }
        return false;
    }
}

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

function updateFavoritesCount() {
    const count = getFavoritesCount();
    const badge = document.getElementById('favoritesCount');
    const badgeMobile = document.getElementById('favoritesCountMobile');

    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    if (badgeMobile) {
        badgeMobile.textContent = count;
        badgeMobile.style.display = count > 0 ? 'inline-block' : 'none';
    }
}
