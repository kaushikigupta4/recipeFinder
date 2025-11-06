import Recipe from "../models/Recipe.js";

// Get all recipes
export const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserRecipes = async (req, res) => {
  try {
    // req.user from middleware
    const recipes = await Recipe.find({ user: req.user._id });
      res.status(200).json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single recipe by ID
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new recipe
export const createRecipe = async (req, res) => {
  const { title, ingredients, instructions, image } = req.body;

  try {
    const newRecipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      image,
      user: req.user._id
    });

    res.status(201).json(newRecipe);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a recipe
export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (recipe.user.toString() != req.user._id.toString())
      return res.status(403).json({ message: "not authorised" });
    const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, {
      $set: req.body
    });
    res.status(200).json({
      message: "Recipe upadted successfully",
      recipe: updatedRecipe
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a recipe
export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "not found" });
    if (recipe.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorised" });
    }
    await recipe.deleteOne();
    res.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

