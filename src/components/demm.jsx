// import React from 'react';

// export function Rahul() {
//   function handleClick(e) {
//     console.log('Key pressed:', e.which);  // logs the key that was released
//     // console.log('Input value:', e.target.value); // logs the current input value
//   }

//   return (
//     <input type="text" onKeyUp={handleClick} />
//   );
// }



import React, { useState } from 'react';

const AsciiCodeFinder = () => {
  const [letter, setLetter] = useState('');
  const [asciiCode, setAsciiCode] = useState(null);

  const handleChange = (e) => {
    const value = e.target.value;
    setLetter(value);

    if (value.length === 1) {
      setAsciiCode(value.charCodeAt(0));
    } else {
      setAsciiCode(null);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>ASCII Code Finder</h2>
      <input
        type="text"
        maxLength="1"
        value={letter}
        onChange={handleChange}
        placeholder="Enter a letter"
      />
      {asciiCode !== null && (
        <p>ASCII code of '{letter}': {asciiCode}</p>
      )}
    </div>
  );
};

export default AsciiCodeFinder;
