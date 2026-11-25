import type { Request, Response } from "express";

import {
  deleteSubjectService,
  fetchAllSubjectsService,
  subjectCreationService,
  updateSubjectService,
} from "../services/subjects.services.js";

// --------------------- CREATE SUBJECT CONTROLLER -----------------------------

export const createSubjectController = async (req: Request, res: Response) => {
  try {
    const user_id = req.userId;
    const { subject_name, description } = req.body;

    if (!user_id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!subject_name?.trim()) {
      return res.status(400).json({
        message: "Subject name is required",
      });
    }

    const subjectCreation = await subjectCreationService(
      user_id,
      subject_name.trim(),
      description,
    );

    if (!subjectCreation) {
      return res.status(400).json({
        message: "Error while creating the subject",
      });
    }

    return res.status(201).json({
      message: "Subject created successfully",
      subjectCreation,
    });
  } catch (error) {
    console.error("CREATE SUBJECT ERROR:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// --------------------- UPDATE SUBJECT CONTROLLER -----------------------------

export const updateSubjectController = async (req: Request, res: Response) => {
  try {
    const user_id = req.userId;
    const subject_id = req.params.subject_id;

    if (typeof subject_id !== "string") {
      return res.status(400).json({
        message: "Valid subject ID is required",
      });
    }
    const { subject_name, description } = req.body;

    if (!user_id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!subject_id) {
      return res.status(400).json({
        message: "Subject ID is required",
      });
    }

    if (subject_name === undefined && description === undefined) {
      return res.status(400).json({
        message: "At least one field is required",
      });
    }

    if (
      subject_name !== undefined &&
      (typeof subject_name !== "string" || !subject_name.trim())
    ) {
      return res.status(400).json({
        message: "Subject name cannot be empty",
      });
    }

    const updatedSubjects = await updateSubjectService(
      subject_id,
      user_id,
      subject_name?.trim(),
      description,
    );

    if (!updatedSubjects) {
      return res.status(404).json({
        message: "Subject not found",
      });
    }

    return res.status(200).json({
      message: "Subject updated successfully",
      updatedSubjects,
    });
  } catch (error) {
    console.error("UPDATE SUBJECT ERROR:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// --------------------- DELETE SUBJECT CONTROLLER -----------------------------

export const deleteSubjectController = async (req: Request, res: Response) => {
  try {
    const user_id = req.userId;
    const subject_id = req.params.subject_id;

    if (typeof subject_id !== "string") {
      return res.status(400).json({
        message: "Valid subject ID is required",
      });
    }

    if (!user_id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    if (!subject_id) {
      return res.status(400).json({
        message: "Subject ID is required",
      });
    }

    const deletedSubjects = await deleteSubjectService(subject_id, user_id);

    if (!deletedSubjects) {
      return res.status(404).json({
        message: "Subject not found",
      });
    }

    return res.status(200).json({
      message: "Subject deleted successfully",
      deletedSubjects,
    });
  } catch (error) {
    console.error("DELETE SUBJECT ERROR:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// --------------------- GET ALL SUBJECTS CONTROLLER -----------------------------

export const fetchAllSubjectsController = async (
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

    const subjectsData = await fetchAllSubjectsService(user_id);

    return res.status(200).json({
      message: "Subjects fetched successfully",
      subjectsData,
    });
  } catch (error) {
    console.error("FETCH SUBJECTS ERROR:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
