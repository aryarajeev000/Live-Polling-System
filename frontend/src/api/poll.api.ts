const API_URL = "https://live-polling-system-ba26.onrender.com/api";
const TEACHER_SECRET = "intervue-teacher-secret";

export interface CreatePollOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export const createPollApi = async (
  question: string,
  options: CreatePollOption[],
  duration: number
) => {
  const res = await fetch(`${API_URL}/poll`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-teacher-secret": TEACHER_SECRET
    },
    body: JSON.stringify({ question, options, duration })
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to create poll");
  }

  return res.json();
};

export const closePollApi = async (pollId: string) => {
  const res = await fetch(`${API_URL}/poll/${pollId}/close`, {
    method: "POST",
    headers: {
      "x-teacher-secret": TEACHER_SECRET
    }
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to close poll");
  }

  return res.json();
};
