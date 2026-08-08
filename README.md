# 🎬 React Movie Search

A modern React application for searching movies using the **TMDB API**. The application allows users to search for movies, browse results, and view detailed information in a modal window.

## ✨ Features

- 🔍 Search movies by title
- 🎞️ Display movie posters and titles
- 📖 View detailed movie information in a modal
- ⏳ Loading indicator during API requests
- ⚠️ Error handling for failed requests
- 🔔 Toast notifications for invalid searches and empty results
- 📱 Responsive layout
- 🚪 Close modal by:
  - Close button
  - Clicking the backdrop
  - Pressing the **Escape** key
- 🔒 Prevent page scrolling while the modal is open

## 🛠️ Tech Stack

- React 19
- TypeScript
- Vite
- Axios
- **TanStack Query** (React Query) - Server state management and data fetching
- React Hot Toast
- React Pagination
- CSS Modules
- Modern Normalize
- TMDB API

## 📂 Project Structure

```
src/
├── components/
│   ├── App/
│   ├── ErrorMessage/
│   ├── Loader/
│   ├── MovieGrid/
│   ├── MovieModal/
│   └── SearchBar/
├── services/
│   └── movieService.ts
├── types/
│   └── movie.ts
└── main.tsx
```

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/Milosska/03-react-movies.git
cd 03-react-movies
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the project root and add your TMDB API token:

```env
VITE_TMDB_TOKEN=your_tmdb_access_token
```

You can obtain an API Read Access Token from your TMDB account.

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## 🎯 Functionality

### Search

- Search movies by title.
- Empty search requests display a toast notification.
- Previous search results are cleared before a new search.
- If no movies are found, a notification is displayed.

### Movie Gallery

- Displays movie posters and titles.
- Rendered only when search results are available.

### Movie Details

Selecting a movie opens a modal displaying:

- Backdrop image
- Movie title
- Overview
- Release date
- Average rating

### Pagination

- Browse through search results across multiple pages
- Efficient data loading with TanStack Query caching
- Seamless navigation between result pages

### Modal Behavior

The modal can be closed by:

- Clicking the close button
- Clicking outside the modal
- Pressing the **Escape** key

Background scrolling is disabled while the modal is open.

## 📦 API

This project uses the **The Movie Database (TMDB) API**.

https://developer.themoviedb.org/

## 🌐 Live Demo

https://03-react-movies-ivory-psi.vercel.app

## 👨‍💻 Author

Created as part of the GoIT React course.
