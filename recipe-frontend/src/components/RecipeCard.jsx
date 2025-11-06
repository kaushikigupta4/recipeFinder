import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
export default function RecipeCard({ recipe }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const favorite = isFavorite(recipe?._id);
  return (
    <div
      className="bg-white shadow-md rounded-xl overflow-hidden 
    hover:shadow-xl hover:-translate-y-1  transition-all relative"
    >
      <img
        src={recipe?.image}
        alt={recipe?.title}
        className="w-full h-52 object-cover"
      />

      <button
        onClick={() =>
          favorite ? removeFromFavorites(recipe?._id) : addToFavorites(recipe)
        }
        className={`absolute top-1 right-1 px-3 py-1 rounded-lg 
      text-sm ${
        favorite
          ? "bg-red-500 text-white"
          : "bg-white text-red-500 border border-red-400"
      }`}
      >
        {favorite ? "♥" : "♡"}
      </button>

      <div className="p-4 flex flex-col justify-between h-30">
        <h2
          className="font-semibold text-lg text-gray-800 mb-2 
        line-clamp-2"
        >
          {recipe?.title}
        
        </h2>
        <Link
          to={`recipe/${recipe?._id}`}
          className="text-blue-600 font-medium hover:underline"
        >

          View Details →
        </Link>
      </div>
    </div>
  );
}
