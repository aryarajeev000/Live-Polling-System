import { Router } from "express";
import {
  createPoll,
  getActivePoll,
  closePoll
} from "../controllers/poll.controller.js";
import teacherGuard from "../middlewares/teacher.middleware.js";

const router = Router();

/**
 * Teacher routes
 */
router.post("/poll", teacherGuard, createPoll);
router.post("/poll/:pollId/close", teacherGuard, closePoll);

/**
 * Shared (Student / Teacher)
 */
router.get("/poll/active", getActivePoll);

export default router;
