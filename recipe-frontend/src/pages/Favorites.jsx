import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";

export default function Favorites() {
  const { favorites, loading } = useFavorites();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Favorites ❤️</h1>
      {loading ? (
        <Loader />
      ) : favorites.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          No favorites yet. Add some!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((f) => (
            <RecipeCard key={f._id} recipe={f} />
          ))}
        </div>
      )}
    </div>
  );
}
