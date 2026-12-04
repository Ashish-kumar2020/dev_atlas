
import type { Request, Response } from "express";
import { createBookmarkService, deleteBookmarkService, fetchUserBookmarkService } from "../services/bookmarks.service.js";

// import {
//   createBookmarkService,
//   fetchUserBookmarkService,
// } from "../services/bookmark.service.js";

export const createBookmarkController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { title, bookmark_link, category_name } = req.body;
    const user_id = req.userId;

    if (
      !user_id ||
      !title?.trim() ||
      !bookmark_link?.trim() ||
      !category_name?.trim()
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const bookmarksData = await createBookmarkService(
      user_id,
      title.trim(),
      bookmark_link.trim(),
      category_name.trim(),
    );

    return res.status(201).json({
      message: "Bookmark Added Successfully",
      bookmarksData,
    });
  } catch (error) {
    console.error("Create bookmark error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const fetchUserBookmarkController = async (
  req: Request,
  res: Response,
) => {
  try {
    const user_id = req.userId;

    if (!user_id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const userBookmarkData = await fetchUserBookmarkService(user_id);

    return res.status(200).json({
      message: "Bookmark fetched successfully",
      userBookmarkData,
    });
  } catch (error) {
    console.error("Fetch bookmark error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};



export const deleteBookmarkController = async (
  req: Request,
  res: Response,
) => {
  try {
    const bookmark_id = req.params.bookmark_id;
    const user_id = req.userId;

    if (!user_id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (typeof bookmark_id !== "string") {
      return res.status(400).json({
        message: "Valid bookmark ID is required",
      });
    }

    const deletedBookmarkData = await deleteBookmarkService(
      user_id,
      bookmark_id,
    );

    if (!deletedBookmarkData) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    return res.status(200).json({
      message: "Bookmark deleted successfully",
      deletedBookmarkData,
    });
  } catch (error) {
    console.error("Delete bookmark error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
