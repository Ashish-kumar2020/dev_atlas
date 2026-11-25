import express from "express";

import {
  createSubjectController,
  deleteSubjectController,
  fetchAllSubjectsController,
  updateSubjectController,
} from "../controllers/subjects.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, createSubjectController);
router.get("/", authMiddleware, fetchAllSubjectsController);
router.patch("/:subject_id", authMiddleware, updateSubjectController);
router.delete("/:subject_id", authMiddleware, deleteSubjectController);

export default router;