import express from "express";
import {
    getAllEntries,
    createEntry,
    updateEntry,
    deleteEntry,
} from "../controllers/entryController.js";

import { validateEntry } from "../middleware/validation.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authenticateToken, getAllEntries);             // List with pagination support
router.post("/create", authenticateToken, validateEntry, createEntry);  // Create with validation
router.put("/:id", authenticateToken, validateEntry, updateEntry); // Update with validation
router.delete("/:id", authenticateToken, deleteEntry);         // Delete by id

export default router;
