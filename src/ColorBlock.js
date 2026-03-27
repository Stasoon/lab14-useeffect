import React, { useState, useEffect } from 'react';

const ColorBlock = () => {
  const [color, setColor] = useState('red');

  useEffect(() => {
    console.log('Поточний колір блока:', color);
  }, [color]);

  const toggleColor = () => {
    if (color === 'red') {
      setColor('blue');
    } else {
      setColor('red');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <div
        style={{
          width: '200px',
          height: '200px',
          backgroundColor: color,
          margin: '0 auto 20px',
          border: '2px solid black',
          borderRadius: '8px',
          transition: 'background-color 0.3s ease'
        }}
      ></div>
      <button 
        onClick={toggleColor} 
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Змінити колір
      </button>
    </div>
  );
};

export default ColorBlock;