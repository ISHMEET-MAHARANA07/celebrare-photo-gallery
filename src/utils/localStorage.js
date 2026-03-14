export const loadFavourites = () => {
  const data = localStorage.getItem("favourites");
  return data ? JSON.parse(data) : [];
};

export const saveFavourites = (favourites) => {
  localStorage.setItem("favourites", JSON.stringify(favourites));
};