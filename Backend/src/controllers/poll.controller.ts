import { Request, Response } from "express";
import Poll from "../models/poll.model.js";
import Vote from "../models/vote.model.js";
import { getRemainingTime } from "../utils/timer.js";
import { getIO } from "../config/socket.js";

/**
 * Create Poll (Teacher)
 */
export const createPoll = async (req: Request, res: Response) => {
  const { question, options, duration } = req.body;

  const activePoll = await Poll.findOne({ isActive: true });
  if (activePoll) {
    return res.status(400).json({ message: "Poll already active" });
  }

  const correctCount = options.filter(
    (o: any) => o.isCorrect === true
  ).length;

  if (correctCount !== 1) {
    return res
      .status(400)
      .json({ message: "Exactly one correct option required" });
  }

  const poll = await Poll.create({
    question,
    options,
    duration,
    startTime: new Date(),
    isActive: true
  });

  const io = getIO();

  // 🔥 emit poll start
  io.emit("poll:state", {
    poll,
    remainingTime: duration
  });

  // 🔥 auto close poll
  setTimeout(async () => {
    const stillActive = await Poll.findById(poll._id);
    if (stillActive?.isActive) {
      await Poll.findByIdAndUpdate(poll._id, { isActive: false });
      io.emit("poll:state", { poll: null });
    }
  }, duration * 1000);

  return res.status(201).json(poll);
};

/**
 * Get Active Poll
 */
export const getActivePoll = async (_req: Request, res: Response) => {
  const poll = await Poll.findOne({ isActive: true });
  if (!poll) return res.json({ poll: null });

  return res.json({
    poll,
    remainingTime: getRemainingTime(poll.startTime, poll.duration)
  });
};

/**
 * Close Poll (Teacher)
 */
export const closePoll = async (req: Request, res: Response) => {
  const poll = await Poll.findByIdAndUpdate(
    req.params.pollId,
    { isActive: false },
    { new: true }
  );

  if (!poll) return res.status(404).json({ message: "Poll not found" });

  const results = await Vote.aggregate([
    { $match: { pollId: poll._id } },
    { $group: { _id: "$optionId", count: { $sum: 1 } } }
  ]);

  const io = getIO();
  io.emit("poll:state", { poll: null });

  return res.json({ poll, results });
};
