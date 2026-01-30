import { Server, Socket } from "socket.io";
import Poll from "../models/poll.model.js";
import Vote from "../models/vote.model.js";
import { getRemainingTime } from "../utils/timer.js";

const stripCorrectness = (poll: any) => {
  return {
    ...poll.toObject(),
    options: poll.options.map((opt: any) => ({
      id: opt.id,
      text: opt.text
    }))
  };
};

const registerPollSocket = async (
  io: Server,
  socket: Socket
) => {
  /**
   * REFRESH / JOIN RECOVERY
   */
  const activePoll = await Poll.findOne({ isActive: true });

  if (activePoll) {
    socket.emit("poll:state", {
      poll: stripCorrectness(activePoll),
      remainingTime: getRemainingTime(
        activePoll.startTime,
        activePoll.duration
      )
    });
  } else {
    socket.emit("poll:state", { poll: null });
  }

  /**
   * STUDENT VOTE
   */
  socket.on(
    "poll:vote",
    async ({ pollId, studentId, optionId }) => {
      try {
        await Vote.create({ pollId, studentId, optionId });
      } catch {
        return;
      }

      const results = await Vote.aggregate([
        { $match: { pollId } },
        {
          $group: {
            _id: "$optionId",
            count: { $sum: 1 }
          }
        }
      ]);

      io.emit("poll:results", results);
    }
  );
};

export default registerPollSocket;
