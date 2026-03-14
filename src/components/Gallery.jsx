import React from "react";
import PhotoCard from "./PhotoCard";

const Gallery = ({ photos, favourites, toggleFavourite }) => {

  return (
    <div className="grid gap-6 
    grid-cols-1 
    sm:grid-cols-2 
    lg:grid-cols-4">

      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          isFavourite={favourites.includes(photo.id)}
          toggleFavourite={toggleFavourite}
        />
      ))}

    </div>
  );
};

export default Gallery;