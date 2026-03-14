import React, { useState, useReducer, useMemo, useCallback, useEffect } from "react";

import useFetchPhotos from "./hooks/useFetchPhotos";
import { favouritesReducer } from "./reducer/favouritesReducer";
import { loadFavourites, saveFavourites } from "./utils/localStorage";

import SearchBar from "./components/SearchBar";
import Gallery from "./components/Gallery";

function App() {

  const { photos, loading, error } = useFetchPhotos();

  const [searchTerm, setSearchTerm] = useState("");

  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    loadFavourites
  );

  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  const toggleFavourite = (id) => {
    dispatch({ type: "TOGGLE_FAVOURITE", payload: id });
  };

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, searchTerm]);

  if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
    </div>
  );
}

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Photo Gallery
      </h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={handleSearch}
      />

      <Gallery
        photos={filteredPhotos}
        favourites={favourites}
        toggleFavourite={toggleFavourite}
      />

    </div>
  );
}

export default App;