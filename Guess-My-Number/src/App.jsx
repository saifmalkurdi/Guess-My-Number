import { useEffect, useState } from "react";

const rand = () => Math.trunc(Math.random() * 20) + 1;

export default function App() {
  // state
  const [secret, setSecret] = useState(rand());
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(20);
  const [highscore, setHighscore] = useState(() => {
    try {
      const raw = localStorage.getItem("highscore");
      return raw ? Number(raw) : 0;
    } catch {
      return 0;
    }
  });
  const [message, setMessage] = useState("Start guessing...");
  const [won, setWon] = useState(false);
  const [shake, setShake] = useState(false);
  const [animateMessage, setAnimateMessage] = useState(false);

  // effects
  useEffect(() => {
    const input = document.querySelector("#guess-input");
    if (input) input.focus();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("highscore", String(highscore));
      // eslint-disable-next-line
    } catch {}
  }, [highscore]);

  // helpers for animations
  const triggerMessageAnimation = () => {
    setAnimateMessage(true);
    setTimeout(() => setAnimateMessage(false), 520);
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 420);
  };

  // handlers
  const check = () => {
    const g = Number(guess);

    if (!g) {
      setMessage("⛔ No number!");
      triggerMessageAnimation();
      triggerShake();
      return;
    }

    if (g === secret) {
      setMessage("🎉 Correct Number!");
      setWon(true);
      if (score > highscore) setHighscore(score);
      triggerMessageAnimation();
    } else {
      if (score > 1) {
        setMessage(g > secret ? "📈 Too high!" : "📉 Too low!");
        setScore((s) => s - 1);
        triggerMessageAnimation();
        triggerShake();
      } else {
        setMessage("💥 You lost the game!");
        setScore(0);
        triggerMessageAnimation();
        triggerShake();
      }
    }
  };

  const again = () => {
    setSecret(rand());
    setScore(20);
    setGuess("");
    setMessage("Start guessing...");
    setWon(false);
    const input = document.querySelector("#guess-input");
    if (input) input.focus();
  };

  const handleKey = (e) => {
    if (e.key === "Enter") check();
  };

  // render
  return (
    <div className={`app ${won ? "won" : ""}`}>
      <header className="header">
        <h1>Guess My Number!</h1>
        <p className="between">(Between 1 and 20)</p>
        <button className="btn again" onClick={again}>
          Again!
        </button>
        <div className="number">{won ? secret : "?"}</div>
      </header>

      <main className="main">
        <section className="left">
          <label htmlFor="guess-input" className="sr-only">
            Enter your guess
          </label>
          <input
            id="guess-input"
            className="guess"
            type="number"
            min="1"
            max="20"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={handleKey}
            placeholder="?"
          />
          <button className="btn primary" onClick={check}>
            Check!
          </button>
        </section>

        <section className="right">
          <p
            className={`message ${shake ? "shake" : ""}`}
            data-animate={animateMessage}
          >
            {message}
          </p>
          <div className="scores">
            <p>
              💯 Score: <span className="score">{score}</span>
            </p>
            <p>
              🥇 Highscore: <span className="highscore">{highscore}</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">Built with React + Vite</footer>
    </div>
  );
}
