// counter.js
// Updates the favorites badge count in the navbar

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
