import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  function handleCount(op) {
    if (op === "add") {
      setCount(count + 1);
    } else if (op === "subtract") {
      setCount(count - 1);
    } else if (op === "reset") {
      setCount(0);
    }
  }

  return (
    <>
      <h1>Counter App</h1>
      <h3>Count: {count}</h3>
      <div className="card">
        <button disabled={count >= 10} onClick={() => handleCount("add")}>
          +
        </button>
        <button disabled={count <= 0} onClick={() => handleCount("subtract")}>
          -
        </button>
      </div>
      <button onClick={() => handleCount("reset")}>Reset</button>
    </>
  );
}

export default App;
