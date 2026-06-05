// normalizeBook.js
// Cleans up raw API data into a simple format our app can use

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
