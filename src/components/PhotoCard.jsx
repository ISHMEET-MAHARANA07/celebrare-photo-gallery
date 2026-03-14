import React from "react";

const PhotoCard = ({ photo, isFavourite, toggleFavourite }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition duration-300">
      
      <img
        src={`https://picsum.photos/id/${photo.id}/400/300`}
        alt={photo.author}
        className="w-full h-60 object-cover"
      />

      <div className="p-4 flex justify-between items-center">
        <p className="text-sm font-medium">{photo.author}</p>

        <button
          onClick={() => toggleFavourite(photo.id)}
          className="text-xl"
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>
      </div>

    </div>
  );
};

export default PhotoCard;