import express from "express";
import {
  getRecipes,
  getUserRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
} from "../controllers/recipeController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getRecipes);

router.get("/user", authMiddleware, getUserRecipes)

router.post("/", authMiddleware, createRecipe);

router
  .route("/:id")
  .get(authMiddleware, getRecipeById)
  .put(authMiddleware, updateRecipe)
  .delete(authMiddleware, deleteRecipe);

export default router;
