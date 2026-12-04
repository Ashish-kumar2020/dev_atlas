import express from "express";
import { createBookmarkController, deleteBookmarkController, fetchUserBookmarkController } from "../controllers/bookmarks.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const bookmarkRouter = express.Router();

bookmarkRouter.post("/",authMiddleware, createBookmarkController)
bookmarkRouter.get("/",authMiddleware, fetchUserBookmarkController)
bookmarkRouter.delete("/:bookmark_id",authMiddleware,deleteBookmarkController);
export default bookmarkRouter;