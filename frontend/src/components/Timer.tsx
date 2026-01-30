interface TimerProps {
  timeLeft: number;
}

const Timer = ({ timeLeft }: TimerProps) => {
  return <p>Time left: {timeLeft}s</p>;
};

export default Timer;
