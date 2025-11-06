"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function EditRecipeModal({ open, setOpen, recipe, onRecipeUpdated }) {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Prefill modal fields when recipe data changes
  useEffect(() => {
    if (recipe) {
      setTitle(recipe.title || "");
      setIngredients(recipe.ingredients?.join(", ") || "");
      setInstructions(recipe.instructions || "");
      setImage(recipe.image || "");
      setImageFile(null);
    }
  }, [recipe]);

  // Handle image upload to Cloudinary
  const handleImageUpload = async () => {
    try {
      const formData = new FormData();
      formData.append("image", imageFile);

      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      return data.imageUrl; // returned from backend
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error("Image upload failed!");
      return null;
    }
  };

  // Handle recipe update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem("token");

    let imageUrl = image;
    if (imageFile) {
      const uploadedUrl = await handleImageUpload();
      if (uploadedUrl) imageUrl = uploadedUrl;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/recipes/${recipe._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          ingredients: ingredients.split(",").map((i) => i.trim()),
          instructions,
          image: imageUrl,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Recipe updated successfully!");
        onRecipeUpdated(data);
        setOpen(false);
      } else {
        toast.error(data.message || "Failed to update recipe");
      }
    } catch (err) {
      console.error("Error updating recipe:", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg relative">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Edit Recipe
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Recipe Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded-md"
            required
          />
          <input
            type="text"
            placeholder="Ingredients (comma separated)"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            className="border p-2 rounded-md"
            required
          />
          <textarea
            placeholder="Instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="border p-2 rounded-md"
            rows="4"
            required
          />

          <div>
            <label className="block mb-1 text-gray-700 font-medium">Recipe Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
            {(imageFile || image) && (
              <img
                src={imageFile ? URL.createObjectURL(imageFile) : image}
                alt="Preview"
                className="w-full h-40 object-cover rounded-md mt-2"
              />
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Recipe"}
          </button>
        </form>

        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
