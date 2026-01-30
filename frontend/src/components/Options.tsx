import "../styles/poll.css";

interface Option {
  id: string;
  text: string;
  isCorrect?: boolean; // optional for quiz mode
}

interface OptionsProps {
  options: Option[];
  onVote: (optionId: string) => void;
  disabled: boolean;
  selectedOptionId?: string | null;
  showCorrectness?: boolean;
}

const Options = ({
  options,
  onVote,
  disabled,
  selectedOptionId,
  showCorrectness = false
}: OptionsProps) => {
  return (
    <>
      {options.map((opt) => {
        let className = "option";

        if (disabled) className += " disabled";

        if (showCorrectness && selectedOptionId === opt.id) {
          className += opt.isCorrect
            ? " correct"
            : " wrong";
        }

        return (
          <div
            key={opt.id}
            className={className}
            onClick={() => !disabled && onVote(opt.id)}
          >
            <span>{opt.text}</span>
            <span>→</span>
          </div>
        );
      })}
    </>
  );
};

export default Options;
