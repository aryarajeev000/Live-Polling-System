import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";
import type { ReactNode } from "react";
import { Socket } from "socket.io-client";
import { useSocket } from "../hooks/useSocket";

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Poll {
  _id: string;
  question: string;
  options: Option[];
  duration: number;
  startTime: string;
  isActive: boolean;
}

interface PollContextType {
  poll: Poll | null;
  remainingTime: number;
  results: Record<string, number>;
  socket: Socket | null;
}

const PollContext = createContext<PollContextType | null>(null);

export const PollProvider = ({ children }: { children: ReactNode }) => {
  const socket = useSocket();

  const [poll, setPoll] = useState<Poll | null>(null);
  const [remainingTime, setRemainingTime] = useState<number>(0);
  const [results, setResults] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!socket) return;

    const handlePollState = (data: any) => {
      // 🛡️ safety guard
      if (!data || !("poll" in data)) return;

      setPoll(data.poll);

      // poll started
      if (data.poll && typeof data.remainingTime === "number") {
        setRemainingTime(data.remainingTime);
        setResults({});
      }

      // poll ended
      if (data.poll === null) {
        setRemainingTime(0);
        setResults({});
      }
    };

    const handlePollResults = (data: any[]) => {
      const formatted: Record<string, number> = {};
      data.forEach((item) => {
        formatted[item._id] = item.count;
      });
      setResults(formatted);
    };

    socket.on("poll:state", handlePollState);
    socket.on("poll:results", handlePollResults);

    return () => {
      socket.off("poll:state", handlePollState);
      socket.off("poll:results", handlePollResults);
    };
  }, [socket]);

  return (
    <PollContext.Provider
      value={{ poll, remainingTime, results, socket }}
    >
      {children}
    </PollContext.Provider>
  );
};

export const usePoll = () => {
  const context = useContext(PollContext);
  if (!context) {
    throw new Error("usePoll must be used inside PollProvider");
  }
  return context;
};
