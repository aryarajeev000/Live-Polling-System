export const getRemainingTime = (
  startTime: Date,
  duration: number
): number => {
  const elapsed = Math.floor(
    (Date.now() - startTime.getTime()) / 1000
  );

  return Math.max(duration - elapsed, 0);
};
