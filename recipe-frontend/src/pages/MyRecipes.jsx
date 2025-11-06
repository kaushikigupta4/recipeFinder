import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import AddRecipeModal from "../components/AddRecipeModal";
import EditRecipeModal from "../components/EditRecipeModal";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const[loading, setLoading] = useState(false)
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchMyRecipes = async () => {
      try {
        setLoading(true)
        const res = await fetch("http://localhost:5000/api/recipes/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok) setRecipes(data);
        setLoading(false)
      } catch (err) {
        console.error("Failed to fetch recipes:", err);
      }
    };
    fetchMyRecipes();
  }, [token]);

  //  Handle recipe added
  const handleRecipeAdded = (newRecipe) => {
    setRecipes((prev) => [...prev, newRecipe]);
  };

  //  Handle recipe updated
  const handleRecipeUpdated = (updatedRecipe) => {
    setRecipes((prev) =>
      prev.map((r) => (r._id === updatedRecipe._id ? updatedRecipe : r))
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setRecipes((prev) => prev.filter((r) => r._id !== id));
        toast.success("Recipe deleted successfully!");
      } else {
        const errData = await res.json();
        toast.error(errData.message || "Failed to delete recipe");
      }
    } catch (err) {
      console.error("Error deleting recipe:", err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="p-6">
        {loading && <Loader/>}
      <h1 className="text-3xl font-bold mb-6 text-center">My Recipes</h1>

      {recipes.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          You don’t have any recipes yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white shadow-md rounded-xl p-4 flex flex-col justify-between"
            >
              <RecipeCard recipe={recipe} />

              <div className="flex justify-between mt-3">
                <button
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    setOpenEdit(true);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(recipe._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/*  Add Recipe Button */}
      <button
        className="block w-fit mx-auto mt-8 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        onClick={() => setOpenAdd(true)}
      >
        + Add New Recipe
      </button>

      {/* Modals */}
      {openAdd && (
        <AddRecipeModal
          open={openAdd}
          setOpen={setOpenAdd}
          onRecipeAdded={handleRecipeAdded}
        />
      )}

      {openEdit && (
        <EditRecipeModal
          open={openEdit}
          setOpen={setOpenEdit}
          recipe={selectedRecipe}
          onRecipeUpdated={handleRecipeUpdated}
        />
      )}
    </div>
  );
};

export default MyRecipes;
