import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import Loader from "../components/Loader";
import toast from "react-hot-toast";

const ViewRecipeDetail = () => {
const { id } = useParams();
console.log(id)
const [recipe, setRecipe] = useState(null);
const [loading, setLoading] = useState(true);
const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
const token = localStorage.getItem("token");

useEffect(() => {
const fetchRecipe = async () => {
try {
setLoading(true);
const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
headers: { Authorization: `Bearer ${token}` },
});
const data = await res.json();
console.log(data)
if (res.ok) setRecipe(data);
else toast.error(data.message || "Recipe not found");
setLoading(false);
} catch (err) {
console.error("Failed to fetch recipe:", err);
toast.error("Something went wrong!");
setLoading(false);
}
};
fetchRecipe();
}, [id, token]);

if (loading) return <Loader />;

if (!recipe)
return ( <div className="text-center mt-20 text-gray-500">
Recipe not found. </div>
);

const favorite = isFavorite(recipe._id);

return ( <div className="max-w-3xl mx-auto p-6"> <div className="relative bg-white shadow-md rounded-xl overflow-hidden"> <img
       src={recipe.image}
       alt={recipe.title}
       className="w-full h-64 object-cover"
     />


    <button
      onClick={() =>
        favorite ? removeFromFavorites(recipe._id) : addToFavorites(recipe)
      }
      className={`absolute top-4 right-4 px-4 py-2 rounded-lg text-sm ${
        favorite
          ? "bg-red-500 text-white"
          : "bg-white text-red-500 border border-red-400"
      }`}
    >
      {favorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
    </button>

    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>
      <p className="text-gray-700 text-lg">{recipe.instruction}</p>

      {recipe.ingredients && (
        <div className="mt-4">
          <h2 className="font-semibold text-xl mb-2">Ingredients:</h2>
          <ul className="list-disc list-inside text-gray-700">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {recipe.steps && (
        <div className="mt-4">
          <h2 className="font-semibold text-xl mb-2">Steps:</h2>
          <ol className="list-decimal list-inside text-gray-700">
            {recipe.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  </div>
</div>

);
};

export default ViewRecipeDetail
