import React, { useRef, useState } from "react";

export function Example() {
  const clickCountRef = useRef(0);
  const[count,setCount]=useState();

  //useRef is a built-in-react hook that that return a mutable objects with single proprty called current. 

  const handleClick = () => {
   const num= clickCountRef.current += 1;
    // console.log("clickCountRef:", clickCountRef.current);
    setCount(num);
    // Note: this does NOT trigger a re-render
  };

//   console.log("Rendered. Current ref:", clickCountRef.current);

  return (
    <div>
      <h1>Check console for ref updates</h1>
      <button onClick={handleClick}>
        Click Me
      </button>
      <p>Ref value (won’t update visually): {count}</p>
    </div>
  );
}

