import './App.css';
import React, { useState, useRef } from 'react';

import Alert from './Components/Alert';
import About from './Components/About';
import Navbar from './Components/Navbar';
import TextFrom from './Components/TextFrom';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';

const DARK_BG = '#353e3e76';
const LIGHT_BG = 'white';

function App() {
  const [mode, setMode] = useState('light');
  const [modeLabel, setModeLabel] = useState('Light');
  const [alert, setAlert] = useState(null);
  const [userColor, setUserColor] = useState('');

  // Keeps the latest alert timer so quick clicks don't hide a new alert early
  const timerRef = useRef(null);

  const showAlert = (message, type) => {
    clearTimeout(timerRef.current);
    setAlert({ message, type });
    timerRef.current = setTimeout(() => setAlert(null), 2000);
  };

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = DARK_BG;
      document.body.style.color = 'white';
      setModeLabel('Dark');
      showAlert('Hi, Dark mode is on', 'success');
    } else {
      setMode('light');
      document.body.style.backgroundColor = LIGHT_BG;
      document.body.style.color = 'black';
      setModeLabel('Light');
      showAlert('Hi, Light mode is on', 'success');
    }
  };

  // Apply any valid CSS color (typed or picked from a preset swatch)
  const applyColor = (value) => {
    const color = (value || '').trim();

    if (color !== '' && CSS.supports('background-color', color)) {
      document.body.style.backgroundColor = color;
      setUserColor(color);
      showAlert('Background color changed successfully!', 'success');
    } else {
      showAlert('Invalid color entered!', 'danger');
    }
  };

  const changeColor = () => applyColor(userColor);

  // Go back to the default background for the current mode
  const resetColor = () => {
    document.body.style.backgroundColor = mode === 'dark' ? DARK_BG : LIGHT_BG;
    setUserColor('');
    showAlert('Background color reset', 'success');
  };

  return (
    <Router>
      <Navbar
        home="Home"
        aboutLabel="About"
        brand="TextUtil"
        mode={mode}
        modeLabel={modeLabel}
        toggleMode={toggleMode}
        userColor={userColor}
        setUserColor={setUserColor}
        changeColor={changeColor}
        applyColor={applyColor}
        resetColor={resetColor}
      />

      {/* Alert floats over the page, so showing it never moves the content */}
      <div
        style={{
          position: 'fixed',
          top: '70px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 'min(92%, 500px)',
          zIndex: 1080,
          pointerEvents: 'none'
        }}
      >
        <Alert alert={alert} />
      </div>

      <div className="container my-3">
        <Routes>
          <Route
            path="/"
            element={
              <TextFrom
                heading="Text enter here"
                mode={mode}
                showAlert={showAlert}
              />
            }
          />
          <Route path="/about" element={<About mode={mode} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
