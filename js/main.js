// main.js
// Controls the homepage - handles search and loading books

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

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
