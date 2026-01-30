import { useState } from "react";
import { usePoll } from "../context/PollContext";
import { createPollApi, closePollApi } from "../api/poll.api";
import PollCard from "../components/PollCard";
import "../styles/layout.css";
import "../styles/button.css";
import "../styles/teacher.css";

const Teacher = () => {
  const { poll, results } = usePoll();

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState<string[]>(["", ""]);
  const [correctIndex, setCorrectIndex] = useState<number | null>(null);
  const [duration, setDuration] = useState(30);

  const createPoll = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!question.trim()) {
      alert("Please enter a question");
      return;
    }

    if (options.some((o) => !o.trim())) {
      alert("Please fill all options");
      return;
    }

    if (correctIndex === null) {
      alert("Please select the correct option");
      return;
    }

    await createPollApi(
      question,
      options.map((text, idx) => ({
        id: String.fromCharCode(97 + idx),
        text,
        isCorrect: idx === correctIndex
      })),
      duration
    );

    setQuestion("");
    setOptions(["", ""]);
    setCorrectIndex(null);
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  return (
    <div className="page-center">
      <div className="teacher-card">
        {/* 🔑 IMPORTANT FIX HERE */}
        {!poll || !poll.isActive ? (
          <form onSubmit={createPoll}>
            <span className="badge">Intervue Poll</span>
            <h2>Let’s Get Started</h2>
            <p className="subtitle">
              You’ll have the ability to create and manage polls, ask questions,
              and monitor your students’ responses in real-time.
            </p>

            <div className="question-row">
              <div className="question-box">
                <label>Enter your question</label>
                <textarea
                  placeholder="Type your question here"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  required
                />
              </div>

              <div className="timer-box">
                <label>Time</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                >
                  <option value={30}>30 seconds</option>
                  <option value={60}>60 seconds</option>
                  <option value={90}>90 seconds</option>
                </select>
              </div>
            </div>

            <div className="options-section">
              <label>Edit Options</label>

              {options.map((opt, i) => (
                <div className="option-row" key={i}>
                  <input
                    placeholder={`Option ${i + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const copy = [...options];
                      copy[i] = e.target.value;
                      setOptions(copy);
                    }}
                    required
                  />

                  <div className="radio-group">
                    <label>
                      <input
                        type="radio"
                        name="correctOption"
                        checked={correctIndex === i}
                        onChange={() => setCorrectIndex(i)}
                      />
                      Correct
                    </label>
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="add-option-btn"
                onClick={addOption}
              >
                + Add more option
              </button>
            </div>

            <div className="teacher-footer">
              <button type="submit" className="btn-primary">
                Ask Question
              </button>
            </div>
          </form>
        ) : (
          <>
            <PollCard
              question={poll.question}
              options={poll.options}
              results={results}
            />

            <div className="teacher-footer">
              <button
                className="btn-secondary"
                onClick={() => closePollApi(poll._id)}
              >
                Close Poll
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Teacher;
