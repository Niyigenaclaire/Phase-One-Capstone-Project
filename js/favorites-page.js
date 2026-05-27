// Favorites Page JavaScript
// Combined version (works without ES6 modules)

// ============================================
// FAVORITES MODULE (copied for standalone use)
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
        return false;
    }
}

function removeFromFavorites(bookKey) {
    const favorites = loadFavorites();
    const filtered = favorites.filter(book => book.key !== bookKey);
    if (filtered.length === favorites.length) {
        return false;
    }
    return saveFavorites(filtered);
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

// ============================================
// FAVORITES PAGE CONTROLLER
// ============================================
const favoritesContainer = document.getElementById('favoritesContainer');
const emptyMessage = document.getElementById('emptyMessage');

function init() {
    console.log('Initializing Favorites page...');
    
    // Update favorites count
    updateFavoritesCount();
    
    // Render favorites
    renderFavorites();
    
    console.log('Favorites page initialized!');
}

function renderFavorites() {
    const favorites = getAllFavorites();
    
    if (favorites.length === 0) {
        showEmptyMessage();
        return;
    }
    
    hideEmptyMessage();
    favoritesContainer.innerHTML = '';
    
    favorites.forEach(book => {
        const bookCard = createFavoriteCard(book);
        favoritesContainer.appendChild(bookCard);
    });
}

function createFavoriteCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card bg-white rounded-lg shadow-md overflow-hidden';
    card.setAttribute('data-book-key', book.key);
    
    card.innerHTML = `
        <img 
            src="${book.coverUrl}" 
            alt="Cover of ${book.title}"
            class="w-full h-64 object-cover"
            loading="lazy"
        >
        <div class="p-4">
            <h3 class="text-lg font-semibold mb-2 line-clamp-2">${book.title}</h3>
            <p class="text-gray-600 mb-2">by ${book.author}</p>
            ${book.year ? `<p class="text-sm text-gray-500 mb-4">Published: ${book.year}</p>` : '<div class="mb-4"></div>'}
            <button 
                class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors font-semibold"
            >
                Remove from Favorites
            </button>
        </div>
    `;
    
    const button = card.querySelector('button');
    button.addEventListener('click', () => removeFavorite(book.key, card));
    
    return card;
}

function removeFavorite(bookKey, card) {
    removeFromFavorites(bookKey);
    
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        card.remove();
        
        if (getAllFavorites().length === 0) {
            showEmptyMessage();
        }
    }, 300);
}

function showEmptyMessage() {
    emptyMessage.classList.remove('hidden');
    favoritesContainer.innerHTML = '';
}

function hideEmptyMessage() {
    emptyMessage.classList.add('hidden');
}

// Start the page when it loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
