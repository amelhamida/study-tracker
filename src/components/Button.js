import React from 'react';

function Button({ handleClick, text, color }) {
  const buttonStyle = {
    backgroundColor: color,
    border: 'none',
    padding: '14px 28px',
    margin: '0 10px',
    fontSize: '18px',
    borderRadius: '50px',
    cursor: 'pointer',
    color: 'white',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    fontFamily: 'inherit'
  };

  return (
    <button 
      style={buttonStyle} 
      onClick={handleClick}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.08)';
        e.target.style.boxShadow = '0 6px 12px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
      }}
    >
      {text}
    </button>
  );
}

export default Button;