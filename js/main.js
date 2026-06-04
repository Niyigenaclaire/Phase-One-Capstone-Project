// ============================================
// HOMEPAGE CONTROLLER
// ============================================

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const booksContainer = document.getElementById('booksContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');

async function init() {
    updateFavoritesCount();
    await loadBooks(fetchDefaultBooks());

    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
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
    const buttonBg = isBookFavorite ? '#DC2626' : '#C9888E';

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
                style="background-color: ${buttonBg};"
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
        button.style.backgroundColor = '#C9888E';
    } else {
        addToFavorites(book);
        button.textContent = 'Remove from Favorites';
        button.style.backgroundColor = '#DC2626';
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
