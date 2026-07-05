const { useState } = React;

function PlusIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 4v6h6" />
      <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
    </svg>
  );
}

function CounterApp() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => (c > 0 ? c - 1 : 0));
  const reset = () => setCount(0);

  return (
    <div className="wrapper">
      <div className="card">
        <div className="notch left"></div>
        <div className="notch right"></div>

        <div className="display">
          <p className="eyebrow">Tally Counter</p>
          <h1 className="count">{String(count).padStart(3, "0")}</h1>
        </div>

        <div className="message-row">
          {count === 0 ? (
            <p className="limit-message">Minimum limit reached</p>
          ) : (
            <p className="clicks-message">
              {count} {count === 1 ? "click" : "clicks"} logged
            </p>
          )}
        </div>

        <div className="buttons">
          <button className="btn-decrease" onClick={decrement} disabled={count === 0}>
            <MinusIcon />
            Decrease
          </button>
          <button className="btn-reset" onClick={reset}>
            <ResetIcon />
            Reset
          </button>
          <button className="btn-increase" onClick={increment}>
            <PlusIcon />
            Increase
          </button>
        </div>
      </div>

      <p className="footer-note">
        Built with React's <code>useState</code> hook
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<CounterApp />);
