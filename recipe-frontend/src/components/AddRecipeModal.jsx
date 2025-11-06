"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddRecipeModal({ open, setOpen, onRecipeAdded }) {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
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

    return data.imageUrl;
  } catch (error) {
    toast.error("Image upload failed!");
    console.error(error);
    return null;
  }
};

 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    let imageUrl = image;
    if (imageFile) {
      imageUrl = await handleImageUpload();
    }

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:5000/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          ingredients: ingredients.split(",").map((i) => i.trim()),
          instructions,
          image: imageUrl
        })
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Recipe added successfully!");
        onRecipeAdded(data);
        setOpen(false);
        setTitle("");
        setIngredients("");
        setInstructions("");
        setImage("");
      } else {
        toast.error(data.message || "Failed to add recipe");
      }
    } catch (err) {
      console.error("Error adding recipe:", err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg relative">
        <h2 className="text-2xl font-semibold mb-4 text-center">
          Add New Recipe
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
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
          />
          {imageFile && (
  <img
    src={URL.createObjectURL(imageFile)}
    alt="Preview"
    className="w-full h-40 object-cover rounded-md mt-2"
  />
)}


          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Recipe"}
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
