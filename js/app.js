// Book Explorer - Main Application
// Combined JavaScript file (works without ES6 modules)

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

// ============================================
// API MODULE
// ============================================
const API_BASE_URL = 'https://openlibrary.org';
const COVERS_BASE_URL = 'https://covers.openlibrary.org/b/id';

async function searchBooks(query) {
    try {
        if (!query || query.trim() === '') {
            return { 
                success: false, 
                error: 'Search query cannot be empty' 
            };
        }

        const fields = 'key,title,author_name,cover_i,first_publish_year';
        const url = `${API_BASE_URL}/search.json?q=${encodeURIComponent(query)}&fields=${fields}&limit=12`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const books = data.docs.map(book => normalizeBook(book));
        
        return { 
            success: true, 
            books: books 
        };

    } catch (error) {
        console.error('Error fetching books:', error);
        return { 
            success: false, 
            error: 'Unable to load books. Please check your internet connection and try again.' 
        };
    }
}

async function fetchDefaultBooks() {
    return searchBooks('bestseller fiction');
}

function normalizeBook(apiBook) {
    return {
        key: apiBook.key,
        title: apiBook.title || 'Unknown Title',
        author: apiBook.author_name ? apiBook.author_name[0] : 'Unknown Author',
        coverId: apiBook.cover_i,
        coverUrl: apiBook.cover_i 
            ? `${COVERS_BASE_URL}/${apiBook.cover_i}-M.jpg`
            : 'https://via.placeholder.com/150x200?text=No+Cover',
        year: apiBook.first_publish_year || null
    };
}

// ============================================
// HOMEPAGE CONTROLLER
// ============================================
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const booksContainer = document.getElementById('booksContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');

async function init() {
    console.log('Initializing Book Explorer...');
    
    // Update favorites count
    updateFavoritesCount();
    
    // Load default books
    await loadBooks(fetchDefaultBooks());
    
    // Set up event listeners
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
    
    console.log('Book Explorer initialized!');
}

async function handleSearch(event) {
    event.preventDefault();
    const query = searchInput.value.trim();
    
    if (query === '') {
        await loadBooks(fetchDefaultBooks());
    } else {
        await loadBooks(searchBooks(query));
    }
}

async function loadBooks(fetchPromise) {
    showLoading();
    hideError();
    
    const result = await fetchPromise;
    
    hideLoading();
    
    if (result.success) {
        if (result.books.length === 0) {
            showError('No results found. Try a different search term.');
        } else {
            renderBooks(result.books);
        }
    } else {
        showError(result.error);
    }
}

function renderBooks(books) {
    if (!booksContainer) return;
    
    booksContainer.innerHTML = '';
    
    books.forEach(book => {
        const bookCard = createBookCard(book);
        booksContainer.appendChild(bookCard);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card bg-white rounded-lg shadow-md overflow-hidden';
    
    const isBookFavorite = isFavorite(book.key);
    const buttonText = isBookFavorite ? 'Remove from Favorites' : 'Add to Favorites';
    const buttonStyle = isBookFavorite 
        ? 'background-color: #DC2626; box-shadow: 0 2px 4px rgba(220, 38, 38, 0.3);' 
        : 'background-color: #D4A5A5; box-shadow: 0 2px 4px rgba(212, 165, 165, 0.3);';
    const buttonHoverStyle = isBookFavorite
        ? 'onmouseover="this.style.backgroundColor=\'#B91C1C\'; this.style.transform=\'scale(1.05)\'" onmouseout="this.style.backgroundColor=\'#DC2626\'; this.style.transform=\'scale(1)\'"'
        : 'onmouseover="this.style.backgroundColor=\'#C89B9B\'; this.style.transform=\'scale(1.05)\'" onmouseout="this.style.backgroundColor=\'#D4A5A5\'; this.style.transform=\'scale(1)\'"';
    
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
                class="w-full text-white py-2 px-4 rounded transition-all font-semibold"
                style="${buttonStyle}"
                ${buttonHoverStyle}
                data-book-key="${book.key}"
            >
                ${buttonText}
            </button>
        </div>
    `;
    
    const button = card.querySelector('button');
    button.addEventListener('click', () => toggleFavorite(button, book));
    
    return card;
}

function toggleFavorite(button, book) {
    const isCurrentlyFavorite = isFavorite(book.key);
    
    if (isCurrentlyFavorite) {
        removeFromFavorites(book.key);
        button.textContent = 'Add to Favorites';
        button.style.backgroundColor = '#D4A5A5';
        button.style.boxShadow = '0 2px 4px rgba(212, 165, 165, 0.3)';
        button.setAttribute('onmouseover', "this.style.backgroundColor='#C89B9B'; this.style.transform='scale(1.05)'");
        button.setAttribute('onmouseout', "this.style.backgroundColor='#D4A5A5'; this.style.transform='scale(1)'");
    } else {
        addToFavorites(book);
        button.textContent = 'Remove from Favorites';
        button.style.backgroundColor = '#DC2626';
        button.style.boxShadow = '0 2px 4px rgba(220, 38, 38, 0.3)';
        button.setAttribute('onmouseover', "this.style.backgroundColor='#B91C1C'; this.style.transform='scale(1.05)'");
        button.setAttribute('onmouseout', "this.style.backgroundColor='#DC2626'; this.style.transform='scale(1)'");
    }
}

function showLoading() {
    if (loadingSpinner) loadingSpinner.classList.remove('hidden');
    if (booksContainer) booksContainer.innerHTML = '';
}

function hideLoading() {
    if (loadingSpinner) loadingSpinner.classList.add('hidden');
}

function showError(message) {
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }
    if (booksContainer) booksContainer.innerHTML = '';
}

function hideError() {
    if (errorMessage) errorMessage.classList.add('hidden');
}

// Start the app when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
