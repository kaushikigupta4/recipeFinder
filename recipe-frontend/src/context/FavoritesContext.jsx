import { createContext, useState, useContext, useEffect } from "react";
import toast from "react-hot-toast";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]); // Global favorites
  const [loading, setLoading] = useState(false); // Loading state
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch all favorites when user logs in
  useEffect(() => {
    if (!token) return;

    const fetchFavorites = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/api/favorites", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        console.log("Fetched favorites:", data);

        if (res.ok && Array.isArray(data)) {
          const formatted = data
            .map((fav) => fav?.recipe)
            .filter((recipe) => recipe && recipe._id);
          setFavorites(formatted);
        } else {
          toast.error("Failed to load favorites");
        }
      } catch (err) {
        console.error(err);
        toast.error("Error fetching favorites");
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [token]);

  // Add a recipe to favorites
  const addToFavorites = async (recipe) => {
    if (!recipe?._id) return toast.error("Invalid recipe");

    try {
      const res = await fetch("http://localhost:5000/api/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ recipeId: recipe._id }),
      });

      if (res.status === 400) {
        await removeFromFavorites(recipe._id);
        return;
      }

      if (res.ok) {
        setFavorites((prev) => [...prev, recipe]);
        toast.success("Added to favorites ❤️");
      } else {
        toast.error("Could not add to favorites");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to add to favorites");
    }
  };

  // Remove a recipe from favorites
  const removeFromFavorites = async (recipeId) => {
    if (!recipeId) return toast.error("Invalid recipe ID");

    try {
      const res = await fetch(`http://localhost:5000/api/favorites/${recipeId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setFavorites((prev) => prev.filter((r) => r && r._id !== recipeId));
        toast.success("Removed from favorites 💔");
      } else {
        toast.error("Failed to remove favorite");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove favorite");
    }
  };

  // Check if a recipe is already a favorite
  const isFavorite = (recipeId) =>
    !!recipeId && favorites.some((f) => f && f._id === recipeId);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
