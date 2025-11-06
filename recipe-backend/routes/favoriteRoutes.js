import express from "express";
import {
  addFavorite,
  removeFavorite,
  getFavorites,
} from "../controllers/favoriteController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(authMiddleware, getFavorites)
  .post(authMiddleware, addFavorite);

router.route("/:id")
  .delete(authMiddleware, removeFavorite);

export default router;