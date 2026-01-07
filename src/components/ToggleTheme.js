import React, { useState } from 'react';

function ToggleTheme() {
  const [isDarkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!isDarkMode);
  };

  const themeStyle = {
    backgroundColor: isDarkMode ? '#333' : '#fff',
    color: isDarkMode ? '#fff' : '#333',
    minHeight: '100vh',
    padding: '20px'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: isDarkMode ? '#ff9800' : '#2196f3',
    color: 'white',
    borderRadius: '10px',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <div style={themeStyle}>
      <h2>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h2>
      <button style={buttonStyle} onClick={toggleTheme}>
        Switch to {isDarkMode ? 'Light' : 'Dark'} Theme
      </button>
    </div>
  );
}

export default ToggleTheme;
