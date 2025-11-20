import { useEffect, useRef, useState } from "react";

const POMODORO_SECONDS = 25 * 60;

export default function Pomodoro({ onComplete }) {
  const [seconds, setSeconds] = useState(POMODORO_SECONDS);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef();

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            onComplete?.();
            return POMODORO_SECONDS;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [running, onComplete]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="bg-gradient-to-br from-babyPink/50 via-white to-lavender/40 border border-lavender/50 rounded-2xl p-6 text-center shadow-pastel">
      <p className="text-sm uppercase tracking-wide text-midnight/70">Pomodoro</p>
      <p className="text-4xl font-bold my-4 text-midnight">
        {minutes}:{secs}
      </p>
      <div className="flex justify-center gap-3">
        <button className="bg-midnight px-4 py-2 rounded-full text-white shadow-pastel" onClick={() => setRunning(r => !r)}>
          {running ? "Pause" : "Start"}
        </button>
        <button
          className="border border-lavender/60 px-4 py-2 rounded-full text-midnight/80"
          onClick={() => {
            setRunning(false);
            setSeconds(POMODORO_SECONDS);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}