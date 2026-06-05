// fetchBooks.js
// Fetches book data from the Open Library API

async function searchBooks(query) {
    try {
        if (!query || query.trim() === '') {
            return { success: false, error: 'Search query cannot be empty' };
        }

        const fields = 'key,title,author_name,cover_i,first_publish_year';
        const url = `${API_BASE_URL}/search.json?q=${encodeURIComponent(query)}&fields=${fields}&limit=${BOOKS_LIMIT}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const books = data.docs.map(book => normalizeBook(book));

        return { success: true, books: books };

    } catch (error) {
        console.error('Error fetching books:', error);
        return { success: false, error: 'Unable to load books. Please check your internet connection.' };
    }
}

async function fetchDefaultBooks() {
    return searchBooks(DEFAULT_SEARCH);
}
