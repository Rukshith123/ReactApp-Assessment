import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Simple Counter</h1>
      <p style={{ fontSize: '2rem' }}>{count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={reset} style={{ marginLeft: '10px' }}>Reset</button>
    </div>
  );
}