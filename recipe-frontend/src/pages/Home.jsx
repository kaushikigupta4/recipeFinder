import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("chicken");
  const [error, setError] = useState(null);

  async function fetchRecipes(searchTerm) {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");

      const res = await fetch(
        searchTerm
          ? `http://localhost:5000/api/recipes?search=${encodeURIComponent(searchTerm)}`
          : "http://localhost:5000/api/recipes",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch recipes");
      }

      if (data.length === 0) {
        setRecipes([]);
        setError("No recipes found. Try something else!");
      } else {
        setRecipes(data);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  //initial default render
  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
 
    fetchRecipes(query);
  };

  return (
    <>
      <div className="p-6">
        <form
          action=""
          onSubmit={handleSearch}
          className="flex justify-center mb-8 gap-2 max-w-xl mx-auto"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes (e.g. chicken, pasta...)"
            className="flex-grow border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Search
          </button>
        </form>
      </div>

      {/* Loading state */}
     {
      loading && <Loader/>
     }

      {/* Error state */}
      {error && !loading && (
        <p className="text-center text-red-200 text-lg mt-10">{error}</p>
      )}

      {/* Recipe grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
};

export default Home;
