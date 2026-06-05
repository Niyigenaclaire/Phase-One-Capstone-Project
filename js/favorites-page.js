// favorites-page.js
// Controls the favorites page - displays and removes saved books

const favoritesContainer = document.getElementById('favoritesContainer');
const emptyMessage = document.getElementById('emptyMessage');

function init() {
    updateFavoritesCount();
    renderFavorites();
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
            <button class="w-full bg-red-500 text-white py-2 px-4 rounded font-semibold">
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

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
