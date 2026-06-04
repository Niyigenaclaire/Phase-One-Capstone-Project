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
