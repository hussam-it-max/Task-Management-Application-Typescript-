import { useEffect, useState } from "react";

type CountdownOptions = {
  loop?: boolean; // start again from the beginning at 0 (for the demo)
};

export function useCountdown(totalSeconds: number, { loop = false }: CountdownOptions = {}): number {
  // 1. When does the countdown end? Calculated once, on the first render.
  const [endTime, setEndTime] = useState(() => Date.now() + totalSeconds * 1000);

  // 2. What we show. Starts at the full time.
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  // 3. The timer: started after the component appears, stopped when it disappears.
  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

      if (left === 0 && loop) {
        setEndTime(Date.now() + totalSeconds * 1000); // start again
        setSecondsLeft(totalSeconds);
        return;
      }

      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(intervalId); // finished: no need to keep checking
      }
    };

    const intervalId = setInterval(tick, 250);

    // Cleanup: React calls this before the effect runs again, and when the component unmounts
    return () => clearInterval(intervalId);
  }, [endTime, loop, totalSeconds]);

  return secondsLeft;
}