# Photo Gallery App

A responsive photo gallery built with React and Vite that fetches images from the [Lorem Picsum](https://picsum.photos) API, supports author-based search, and lets users favourite photos with persistent storage.

## Features

- Fetches 50 photos from the Lorem Picsum API
- Search photos by author name
- Toggle favourites with ❤️ / 🤍
- Favourites persisted in `localStorage`
- Responsive grid layout (1 → 2 → 4 columns)
- Loading spinner and error handling

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 3
- `useReducer` for favourites state
- Custom `useFetchPhotos` hook

## Project Structure

```
src/
├── components/
│   ├── Gallery.jsx       # Renders the photo grid
│   ├── PhotoCard.jsx     # Individual photo card with favourite toggle
│   └── SearchBar.jsx     # Author search input
├── hooks/
│   └── useFetchPhotos.js # Fetches photos from Picsum API
├── reducer/
│   └── favouritesReducer.js  # TOGGLE_FAVOURITE reducer
├── utils/
│   └── localStorage.js   # load/save favourites helpers
└── App.jsx               # Root component
```

## Getting Started

### Prerequisites

- Node.js >= 18

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## API

Photos are fetched from:

```
GET https://picsum.photos/v2/list?limit=50
```

Each image is loaded as:

```
https://picsum.photos/id/{id}/400/300
```
