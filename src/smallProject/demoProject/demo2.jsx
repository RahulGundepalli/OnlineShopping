// Parent
import Child from "./demo3";
import { useState } from "react";
// import Child from "./Child";

export default function Parent() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Parent Component</h2>
      <Child value={text} onChange={setText} />
      <p>Current Value: {text}</p>
    </div>
  );
}

