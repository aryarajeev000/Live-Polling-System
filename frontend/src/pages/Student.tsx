import { useEffect, useState } from "react";
import { usePoll } from "../context/PollContext";
import { usePollTimer } from "../hooks/usePollTimer";
import PollCard from "../components/PollCard";
import Options from "../components/Options";
import Loader from "../components/Loader";
import "../styles/layout.css";

const Student = () => {
  const { poll, remainingTime, results, socket } = usePoll();
  const timeLeft = usePollTimer(remainingTime);

  const [studentId, setStudentId] = useState("");
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  // Generate studentId per tab
  useEffect(() => {
    let id = sessionStorage.getItem("studentId");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("studentId", id);
    }
    setStudentId(id);
  }, []);

  // Reset state when a new poll starts
  useEffect(() => {
    setHasVoted(false);
    setSelectedOptionId(null);
  }, [poll?._id]);

  const handleVote = (optionId: string) => {
    if (!socket || !poll || hasVoted) return;

    socket.emit("poll:vote", {
      pollId: poll._id,
      studentId,
      optionId
    });

    setSelectedOptionId(optionId);
    setHasVoted(true);
  };

  // WAIT SCREEN (no active poll)
  if (!poll) {
    return (
      <div className="page-center">
        <div className="card">
          <Loader text="Wait for the teacher to ask questions…" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-center">
      <div>
        <PollCard
          question={poll.question}
          options={poll.options}
          timeLeft={timeLeft}
          results={timeLeft === 0 ? results : undefined}
        />

        {/* Voting Options */}
        {timeLeft > 0 && (
          <Options
            options={poll.options}
            onVote={handleVote}
            disabled={hasVoted}
            selectedOptionId={selectedOptionId}
            showCorrectness={hasVoted}
          />
        )}
      </div>
    </div>
  );
};

export default Student;
