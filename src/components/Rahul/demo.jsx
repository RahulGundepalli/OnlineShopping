import React, { useState } from 'react';

export  function CounterCount() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>           {/* UI reflects state */}
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
