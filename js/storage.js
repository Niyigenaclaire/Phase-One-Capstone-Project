// storage.js
// Handles saving and loading favorites from localStorage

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
