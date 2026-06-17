import { useState, useRef } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import "./App.css";

function App() {
  const [minutes, setMinutes] = useState(25);

  const [timeLeft, setTimeLeft] = useState(25 * 60 * 1000);
  const [totalTime, setTotalTime] = useState(25 * 60 * 1000);

  const intervalRef = useRef(null);

  const progress = (timeLeft / totalTime) * 100;

  const circleColor =
    progress > 50
      ? "success"
      : progress > 20
      ? "warning"
      : "error";

  function startTimer() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTimeLeft) => {
        if (prevTimeLeft <= 100) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }

        return prevTimeLeft - 100;
      });
    }, 100);
  }

  function stopTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function resetTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTimeLeft(totalTime);
  }

  function applyTime() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    const newTime = minutes * 60 * 1000;

    setTotalTime(newTime);
    setTimeLeft(newTime);
  }

  const displayMinutes = String(
    Math.floor(timeLeft / 1000 / 60)
  ).padStart(2, "0");

  const displaySeconds = String(
    Math.floor((timeLeft / 1000) % 60)
  ).padStart(2, "0");

  return (
    <div className="wrapper">
      <h1>Pomodoro Timer</h1>

      <div className="settings">
        <label>
          Minutes:
          <input
            type="number"
            min="1"
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
          />
        </label>

        <button className="set-time" onClick={applyTime}>
          SET TIME
        </button>
      </div>

      <div className="timer-container">
        <CircularProgress
          variant="determinate"
          value={progress}
          color={circleColor}
          size={220}
          thickness={8}
        />

        <div className="timer-text">
          {displayMinutes}:{displaySeconds}
        </div>
      </div>

      <div className="buttons">
        <button className="start" onClick={startTimer}>
          START
        </button>

        <button className="stop" onClick={stopTimer}>
          STOP
        </button>

        <button className="reset" onClick={resetTimer}>
          RESET
        </button>
      </div>
    </div>
  );
}

export default App;