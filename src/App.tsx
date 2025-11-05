import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState<number>(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="container">
      <h1>Counter App</h1>
      <p className="count">{count}</p>
      <div className="buttons">
        <button onClick={decrease}>-</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increase}>+</button>
      </div>
    </div>
  );
}

export default App;
