import Favorite from "../models/Favorite.js";
import Recipe from "../models/Recipe.js";
import mongoose from "mongoose";
export const addFavorite = async (req, res) => {
  try {


    
    const { recipeId } = req.body;
   
    if (!recipeId)
      return res.status(400).json({ message: "recipeId is required" });

    if (!mongoose.Types.ObjectId.isValid(recipeId))
      return res.status(400).json({ message: "Invalid recipeId format" });

    const recipe = await Recipe.findById(recipeId);

    if (!recipe) return res.status(404).json({ message: "Recipe not found" });


    const existing = await Favorite.findOne({
      user: req.user._id,
      recipe: recipeId,
    });
    console.log("Existing favorite:", existing);
    if (existing)
      return res.status(400).json({ message: "Already in favorites" });

    const favorite = await Favorite.create({
      user: req.user._id,
      recipe: recipeId,
    });

    res.status(201).json(favorite);
  } catch (err) {
    console.error("Error adding favorite:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate(
      "recipe"
    );
    console.log(favorites)
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOneAndDelete({
      user: req.user._id,
      recipe: req.params.id,
    });
    if (!favorite) return res.status(404).json({ message: "Not in favorites" });
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
