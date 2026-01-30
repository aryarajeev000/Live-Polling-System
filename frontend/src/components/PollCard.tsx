import Timer from "./Timer";
import "../styles/poll.css";
import "../styles/layout.css";

interface Option {
  id: string;
  text: string;
}

interface PollCardProps {
  question: string;
  options: Option[];
  timeLeft?: number;
  results?: Record<string, number>;
}

const PollCard = ({
  question,
  options,
  timeLeft,
  results
}: PollCardProps) => {
  const totalVotes = results
    ? Object.values(results).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <div className="card">
      <h3 style={{ marginBottom: 12 }}>{question}</h3>

      {typeof timeLeft === "number" && <Timer timeLeft={timeLeft} />}

      {results &&
        options.map((opt) => {
          const count = results[opt.id] || 0;
          const percent =
            totalVotes === 0 ? 0 : Math.round((count / totalVotes) * 100);

          return (
            <div key={opt.id} style={{ marginTop: 16 }}>
              <div className="option">
                <span>{opt.text}</span>
                <span>{percent}%</span>
              </div>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default PollCard;
