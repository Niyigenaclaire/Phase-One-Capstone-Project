# Book Explorer - Phase 1 Capstone Project

A responsive, interactive web application for browsing and saving favorite books using the Open Library API.

## Features

- Search Books: Search thousands of books by title
- Responsive Design: Works on mobile, tablet, and desktop
- Save Favorites: Add books to your favorites list
- Persistent Storage: Favorites saved in browser localStorage
- Modern UI: Beautiful interface built with Tailwind CSS

## Technologies Used

- HTML5
- Tailwind CSS
- JavaScript ES6+ (Modules, Async/Await)
- Open Library API
- localStorage

## Project Structure

```
Phase One Capstone Project/
├── index.html              # Homepage
├── favorites.html          # Favorites page
├── about.html             # About page
├── js/
│   ├── main.js            # Homepage controller
│   ├── favoritesPage.js   # Favorites page controller
│   ├── fetchBooks.js      # API module
│   └── favorites.js       # Favorites management module
├── README.md              # This file
└── .gitignore            # Git ignore file
```

## How to Run

### Option 1: Live Server (Recommended)

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically at `http://localhost:5500`

### Option 2: Python HTTP Server

```bash
# Navigate to project folder
cd "Phase One Capstone Project"

# Start server
python -m http.server 8000

# Open browser to: http://localhost:8000
```

### Option 3: Node.js HTTP Server

```bash
# Install http-server (one time)
npm install -g http-server

# Navigate to project folder
cd "Phase One Capstone Project"

# Start server
http-server

# Open browser to: http://localhost:8080
```

### Option 4: Open HTML File Directly

Simply double-click `index.html` to open in your browser.

**Note**: Some browsers may have CORS restrictions with ES6 modules. Use Option 1 or 2 for best results.

## How to Use

1. Browse Books: The homepage displays popular programming books by default
2. Search: Use the search bar to find books by title
3. Add to Favorites: Click "Add to Favorites" on any book card
4. View Favorites: Navigate to the Favorites page to see your saved books
5. Remove Favorites: Click "Remove from Favorites" to remove a book

## Learning Outcomes

This project demonstrates:

- Responsive web design with Tailwind CSS
- JavaScript ES6 modules for code organization
- Async/await for API calls
- DOM manipulation and event handling
- localStorage for data persistence
- Mobile-first design approach

## Labs Completed

- Lab 1: Responsive Multi-Page Layouts with Tailwind
- Lab 2: DOM Interactivity & JavaScript Modules
- Lab 3: Async JavaScript & API Integration
- Lab 4: GitHub Collaboration Simulation

## Developer

**Niyigena Marie Claire**

Igire Rwanda Organization - Frontend Development Program

**Submission Date**: May 27, 2026

## License

This project is created for educational purposes as part of the Frontend Phase 1 Capstone.

## Acknowledgments

- Data provided by [Open Library API](https://openlibrary.org)
- Styling with [Tailwind CSS](https://tailwindcss.com)
- Igire Rwanda Organization for the learning opportunity
